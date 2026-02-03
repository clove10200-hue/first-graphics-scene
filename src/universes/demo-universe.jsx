/**
 * The scene-manager module serves as an entry point to all scene-related activities, from initialization
 * to access to objects to anything else.
 *
 * The starter version of the scene manager is adapted from the introductory code provided by three.js.
 */
import { Scene, PerspectiveCamera, WebGLRenderer, AmbientLight, DirectionalLight, BufferGeometry, BufferAttribute, Mesh, MeshPhongMaterial, SphereGeometry, Group, PlaneGeometry, Color } from 'three'

import { TextureLoader } from 'three'

import Arrow from '../cast/arrow'

import gdTexture from '../textures/grassTexture.png'

const DEFAULT_ROTATION_RATE = 0.01
const DEFAULT_MOVEMENT_RATE_Y = 0.02
const DEFAULT_ARROW_SCALE = 0.1
const DEFAULT_ARROW_ROTATION_X = 1.517
const DEFAULT_ARROW_X_POSITION = 4
const DEFAULT_ARROW_Y_POSITION = 4
const DEFAULT_ARROW_Z_POSITION = 4

const createDemoUniverse = ({ fieldOfView, width, height, nearPlane, farPlane }) => {
  const scene = new Scene()
  const camera = new PerspectiveCamera(100, width / height, nearPlane, farPlane)
  const textureLoader = new TextureLoader()

  // scene.background = new Color('')
  const renderer = new WebGLRenderer()
  renderer.setSize(width, height)

  scene.add(new AmbientLight('white', .5))
  scene.background = new Color(0x57B8FF)
  camera.position.set(0, 10, -.5)
  camera.lookAt(0, -40, 0)

  const directionalLight = new DirectionalLight('white', 1)
  directionalLight.position.set(-1.5, 1, 2)
  directionalLight.target.position.set(0, 0, 0)
  scene.add(directionalLight)
  scene.add(directionalLight.target)

  const arrow = new Arrow()

  const groundGeometry = new PlaneGeometry(100, 100)
  const groundTexture = textureLoader.load(gdTexture)
  const groundMaterial = new MeshPhongMaterial({ map: groundTexture })
  const groundMesh = new Mesh(groundGeometry, groundMaterial)
  scene.add(groundMesh)
 
  const arrowVelocity = {x:0, y:0.01, z:0}
  const arrowAcceleration = {x:0, y:0, z:-0.0001}

  // const garnet = new Garnet('gray')
  // // scene.add(garnet.mesh)

  // const sphereGeometery = new SphereGeometry()
  // const sphereMaterial = new MeshPhongMaterial({ color: 'white' })
  // const sphereMesh = new Mesh(sphereGeometery, sphereMaterial)
  // // scene.add(sphereMesh)
  // const newBall = new Group()
  // newBall.add(garnet.mesh)
  // newBall.add(sphereMesh)

  // sphereMesh.position.y = 1

  // scene.add(newBall)
  // newBall.position.x = 3
  // const peridot = new Peridot()
  // scene.add(peridot.group)

  // // New hourglass
  // const JH_VERTICES = [
  //   // Top tetrahedron.
  //   [1, 1, 0], // 0
  //   [-1, 1, 0], // 1
  //   [0, 1, 1], // 2
  //   [0, 0, 0], // 3: Center of the hourglass.
  //   // Bottom tetrahedron.
  //   [1, -1, 0], // 4
  //   [-1, -1, 0], // 5
  //   [0, -1, -1]  // 6
  // ]

  // // list the triangles
  // // [0, 1, 2]
  // // [0, 2, 3]
  // // [0, 3, 1]
  // // [2, 1, 3]
  // //
  // // [4, 5, 6]
  // // 3, 4, 6]
  // // [3, 6, 5]
  // // [4, 6, 5]

  // const JH_POSITIONS = [
  //   ...JH_VERTICES[0], ...JH_VERTICES[1], ...JH_VERTICES[2],
  //   ...JH_VERTICES[0], ...JH_VERTICES[2], ...JH_VERTICES[3],
  //   ...JH_VERTICES[0], ...JH_VERTICES[3], ...JH_VERTICES[1],
  //   ...JH_VERTICES[2], ...JH_VERTICES[1], ...JH_VERTICES[3],
  //   ...JH_VERTICES[3], ...JH_VERTICES[5], ...JH_VERTICES[4],
  //   ...JH_VERTICES[3], ...JH_VERTICES[4], ...JH_VERTICES[6],
  //   ...JH_VERTICES[3], ...JH_VERTICES[6], ...JH_VERTICES[5],
  //   ...JH_VERTICES[4], ...JH_VERTICES[5], ...JH_VERTICES[6]
  // ]

  // const JH_TEXTURE_MAP = [
  //   0, 0, 1, 0, 0.5, 1,
  //   0, 0, 1, 0, 0.5, 1,
  //   0, 0, 1, 0, 0.5, 1,
  //   0, 0, 1, 0, 0.5, 1,
  //   0, 0, 1, 0, 0.5, 1,
  //   0, 0, 1, 0, 0.5, 1,
  //   0, 0, 1, 0, 0.5, 1,
  //   0, 0, 1, 0, 0.5, 1.
  // ]

  // console.log(JH_POSITIONS)
  // const jhGeometry = new BufferGeometry()
  // const textureLoader = new TextureLoader()
  // const texture = textureLoader.load(jhTexture)
  // const material = new MeshPhongMaterial({ map: texture })
  // jhGeometry.setAttribute('position', new BufferAttribute(new Float32Array([
  //   ...JH_VERTICES[0], ...JH_VERTICES[1], ...JH_VERTICES[2],
  //   ...JH_VERTICES[3], ...JH_VERTICES[4], ...JH_VERTICES[5]
  // ]), 3))
  // jhGeometry.setAttribute('uv', new BufferAttribute(new Float32Array(JH_TEXTURE_MAP), 2))
  // jhGeometry.computeVertexNormals()
  // jhGeometry.setIndex([
  //   0, 1, 2,
  //   0, 2, 3,
  //   0, 3, 1,
  //   2, 1, 3,
  //   4, 5, 6,
  //   3, 4, 6,
  //   3, 6, 5,
  //   4, 6, 5,
  // ])
  // const jhMesh = new Mesh(jhGeometry, material)
  // scene.add(jhMesh)

  // Moving is a universe-specific behavior: you can decide what these can be.
  let moving = false
  const move = () => {
    moving = true
  }

  const stop = () => {
    moving = false
  }

  const addArrow = () => {
    arrow.group.scale.x = DEFAULT_ARROW_SCALE
    arrow.group.scale.y = DEFAULT_ARROW_SCALE
    arrow.group.scale.z = DEFAULT_ARROW_SCALE
    arrow.group.rotation.x = DEFAULT_ARROW_ROTATION_X
    arrow.group.position.set(DEFAULT_ARROW_X_POSITION, DEFAULT_ARROW_Y_POSITION, DEFAULT_ARROW_Z_POSITION)
    scene.add(arrow.group)
    moving = false
  }

  const removeArrow = () => {
    arrow.group.position.set(DEFAULT_ARROW_X_POSITION, DEFAULT_ARROW_Y_POSITION, DEFAULT_ARROW_Z_POSITION)
    scene.remove(arrow.group)
    moving = false
    arrowVelocity.x = 0
    arrowVelocity.y = 0.01 
    arrowVelocity.z = 0

    arrowAcceleration.x = 0
    arrowAcceleration.y = 0
    arrowAcceleration.z = -0.0001

    lastTimestamp = null
  }

  let lastTimestamp = null
  const animate = timestamp => {
    window.requestAnimationFrame(animate)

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
    move
  }
}

export { createDemoUniverse }
