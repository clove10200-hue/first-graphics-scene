import { CircleGeometry, CylinderGeometry, MeshPhongMaterial, MeshBasicMaterial, Mesh, Group, DoubleSide } from 'three'

class Target {
  constructor({ position = [0, 0, 0], scale = 1, rings, showPole = false } = {}) {
    this.group = new Group()

    // Outer-to-inner colors: white, blue, red, yellow
    const defaultRings = [
      { r: 1.8, color: 0xffffff }, // white (outer)
      { r: 1.2, color: 0x0000ff }, // blue
      { r: 0.7, color: 0xff0000 }, // red
      { r: 0.25, color: 0xffff00 } // yellow (center)
    ]

    rings = rings || defaultRings

    // Compute a Z offset so the entire target sits *above* the ground plane (z=0).
    // Setting the ring centers' Z to outerRadius ensures their minimum Z >= 0.
    const outerRadius = rings[0].r
    const baseZ = outerRadius + 0.02

    // Create colored circular faces so the target shows bright ring colors
    // Use flat materials and layer the rings so inner rings are drawn in front
    let yOffset = 0
    let idx = 0
    for (const ring of rings) {
      const geo = new CircleGeometry(ring.r, 64)
      const mat = new MeshBasicMaterial({ color: ring.color, side: DoubleSide })
      const mesh = new Mesh(geo, mat)
      // Stand the ring upright so it faces along the -Y axis (toward the camera)
      mesh.rotation.x = Math.PI / 2
      // Move rings upward so the entire target is above the ground plane
      mesh.position.z = baseZ
      // Move inner rings slightly closer to the camera (positive y offset)
      mesh.position.y = yOffset
      // Ensure rendering order matches ring order (inner rings have higher index)
      mesh.renderOrder = idx
      this.group.add(mesh)
      yOffset += 0.01
      idx += 1
    }

    if (showPole) {
      const poleGeo = new CylinderGeometry(0.06, 0.06, 2, 12)
      const poleMat = new MeshPhongMaterial({ color: 0x8b5a2b })
      const pole = new Mesh(poleGeo, poleMat)
      // Put the pole below the target so it appears to support it; align with rings in Z
      pole.position.set(0, -1, baseZ)
      this.group.add(pole)
    }

    // Apply given transform options
    this.group.position.set(position[0], position[1], position[2])
    this.group.scale.set(scale, scale, scale)
  }

  setPosition(x, y, z) {
    this.group.position.set(x, y, z)
  }
}

export default Target
