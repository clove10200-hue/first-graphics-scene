/**
 * The scene-manager module serves as an entry point to all scene-related activities, from initialization
 * to access to objects to anything else.
 *
 * The starter version of the scene manager is adapted from the introductory code provided by three.js.
 */
import { Scene, PerspectiveCamera, WebGLRenderer, AmbientLight, DirectionalLight } from 'three'

import Garnet from '../cast/garnet'
import Peridot from '../cast/peridot'

const DEFAULT_ROTATION_RATE = 0.01

const createDemoUniverse = ({ fieldOfView, width, height, nearPlane, farPlane }) => {
  const scene = new Scene()
  const camera = new PerspectiveCamera(fieldOfView, width / height, nearPlane, farPlane)

  const renderer = new WebGLRenderer()
  renderer.setSize(width, height)

  scene.add(new AmbientLight('white', 0.5))

  const directionalLight = new DirectionalLight('white', 1)
  directionalLight.position.set(-1.5, 1, 2)
  directionalLight.target.position.set(0, 0, 0)
  scene.add(directionalLight)
  scene.add(directionalLight.target)

  const garnet = new Garnet('gray')
  scene.add(garnet.mesh)

  const peridot = new Peridot()
  scene.add(peridot.group)

  // Turning is a universe-specific behavior: you can decide what these can be.
  let turning = false
  const turn = () => {
    turning = true
  }

  const stop = () => {
    turning = false
  }

  const animate = () => {
    window.requestAnimationFrame(animate)

    if (turning) {
      garnet.mesh.rotation.x += DEFAULT_ROTATION_RATE
      garnet.mesh.rotation.y += DEFAULT_ROTATION_RATE

      peridot.group.rotation.x -= DEFAULT_ROTATION_RATE / 2
      peridot.group.rotation.y -= DEFAULT_ROTATION_RATE / 4
    }

    renderer.render(scene, camera)
  }

  return {
    camera,
    renderer,
    animate,
    turn,
    stop,
    cast: {
      garnet,
      peridot
    }
  }
}

export { createDemoUniverse }
