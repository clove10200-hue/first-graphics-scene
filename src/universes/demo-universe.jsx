/**
 * The scene-manager module serves as an entry point to all scene-related activities, from initialization
 * to access to objects to anything else.
 *
 * The starter version of the scene manager is adapted from the introductory code provided by three.js.
 */
import { Scene, PerspectiveCamera, WebGLRenderer, AmbientLight, DirectionalLight, Mesh, MeshStandardMaterial, PlaneGeometry, Color } from 'three'
import * as THREE from 'three';
import { TextureLoader } from 'three'
import Arrow from '../cast/arrow'
import Target from '../cast/target'
import gdTexture from '../textures/grassTexture.png'

const TARGET_RADIUS = 5.4
const DEFAULT_ARROW_SCALE = 0.1
const DEFAULT_ARROW_ROTATION_X = Math.PI/2
const DEFAULT_GRAVITY = -0.0000098
const DEFAULT_ARROW_SPEED = 0.05
const DEFAULT_ARROW_X_POSITION = 4
const DEFAULT_ARROW_Y_POSITION = 4
const DEFAULT_ARROW_Z_POSITION = 4

const createDemoUniverse = ({ fieldOfView, width, height, nearPlane, farPlane }) => {
  const scene = new Scene()
  const camera = new PerspectiveCamera(100, width / height, nearPlane, farPlane)
  const textureLoader = new TextureLoader()

  const renderer = new WebGLRenderer()
  renderer.setSize(width, height)

  scene.add(new AmbientLight('white', 0.2))
  scene.background = new Color(0x57B8FF)
  camera.position.set(0, 10, -.5)
  camera.lookAt(0, -40, 0)

  const directionalLight = new DirectionalLight('white', 1)
  directionalLight.position.set(20, -15, 15)
  directionalLight.target.position.set(0, 0, 0)
  scene.add(directionalLight)
  scene.add(directionalLight.target)

  const arrow = new Arrow()
  const arrowPosition = new THREE.Vector3()
  arrow.group.children[0].getWorldPosition(arrowPosition) //gets position of center of arrowhead
  const arrowVelocity = {x:0, y:DEFAULT_ARROW_SPEED, z:0} //vectors defining initial velocity/acceleration of arrow
  const arrowAcceleration = {x:0, y:0, z:DEFAULT_GRAVITY}

  const target = new Target({ position: [0, 25, 0], scale: 3, showPole: true })
  const targetPosition = new THREE.Vector3()
  target.group.children[0].getWorldPosition(targetPosition)  //gets position of center of target
  target.group.rotation.z = Math.PI
  scene.add(target.group)

  const groundGeometry = new PlaneGeometry(100, 100)
  const groundTexture = textureLoader.load(gdTexture)
  const groundMaterial = new MeshStandardMaterial({ map: groundTexture })
  const groundMesh = new Mesh(groundGeometry, groundMaterial)
  scene.add(groundMesh)

  // Moving is a universe-specific behavior: you can decide what these can be.
  let moving = false

  /**
   * Function whose flag flips the moving bool to true when called. Used to activate the animation loop for the arrow.
   */
  const move = () => {
    moving = true
  }

  /**
   * Function that moves arrow to the left one unit, as seen from behind. 
   */
  const arrowLeft = () => {
    if(!moving){
    arrow.group.position.x += -1
    }
  }

  /**
   * Function that moves arrow to the right one unit, as seen from behind. 
   */
  const arrowRight = () => {
    if(!moving){
    arrow.group.position.x += 1
    }
  }

  /**
   * Function that moves arrow up one unit, as seen from behind. 
   */
  const arrowUp = () => {
    if(!moving){
    arrow.group.position.z += 1
    }
  }

  /**
   * Function that moves arrow down one unit, as seen from behind. 
   */
  const arrowDown = () => {
    if(!moving){
    arrow.group.position.z += -1
    }
  }

  /**
   * Function whose flag flips the moving bool to false when called. Used to deactivate the animation loop for the arrow.
   */
  const stop = () => {
    moving = false
  }

  /**
   * Function for adding an arrow object to the scene. Places the object stationary and at the default spawn location for the arrow and rotates it to point parallel with the ground. 
   */
  const addArrow = () => {
    arrow.group.scale.x = DEFAULT_ARROW_SCALE
    arrow.group.scale.y = DEFAULT_ARROW_SCALE
    arrow.group.scale.z = DEFAULT_ARROW_SCALE
    arrow.group.rotation.x = DEFAULT_ARROW_ROTATION_X
    arrow.group.position.set(DEFAULT_ARROW_X_POSITION, DEFAULT_ARROW_Y_POSITION, DEFAULT_ARROW_Z_POSITION)
    scene.add(arrow.group)
    moving = false
  }

  /**
   * Function for removing an arrow object from the scene. Resets the arrow's position, velocity and acceleration vector values back to its defaults. 
   */
  const removeArrow = () => {
    arrow.group.position.set(DEFAULT_ARROW_X_POSITION, DEFAULT_ARROW_Y_POSITION, DEFAULT_ARROW_Z_POSITION)
    scene.remove(arrow.group)
    moving = false
    arrowVelocity.x = 0
    arrowVelocity.y = DEFAULT_ARROW_SPEED 
    arrowVelocity.z = 0

    arrowAcceleration.x = 0
    arrowAcceleration.y = 0
    arrowAcceleration.z = DEFAULT_GRAVITY
    lastTimestamp = null
  }

  let lastTimestamp = null
  const animate = timestamp => {
    window.requestAnimationFrame(animate)
    scene.updateMatrixWorld(true)

    arrow.group.children[0].getWorldPosition(arrowPosition)
    target.group.children[0].getWorldPosition(targetPosition) //updates position of target and arrowhead for collision detection

    if(lastTimestamp === null){
      lastTimestamp = timestamp
    }

    const deltaTimestamp = timestamp - lastTimestamp

    if (moving) {
      arrow.group.position.x += arrowVelocity.x * deltaTimestamp
      arrow.group.position.y += arrowVelocity.y * deltaTimestamp
      arrow.group.position.z += arrowVelocity.z * deltaTimestamp

      arrowVelocity.x += arrowAcceleration.x * deltaTimestamp
      arrowVelocity.y += arrowAcceleration.y * deltaTimestamp
      arrowVelocity.z += arrowAcceleration.z * deltaTimestamp
    }

    if(arrow.group.position.z < groundMesh.position.z){
      removeArrow()
    }

    if(arrow.group.position.y > target.group.position.y && arrowPosition.distanceTo(targetPosition) < TARGET_RADIUS){
      stop()
    }
    
    lastTimestamp = timestamp

    renderer.render(scene, camera)
  }

  return {
    camera,
    renderer,
    animate,
    stop,
    addArrow,
    removeArrow,
    move,
    arrowLeft,
    arrowRight,
    arrowUp,
    arrowDown
  }
}

export { createDemoUniverse }
