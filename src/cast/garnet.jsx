/**
 * We take the approach of organizing each “cast member” in a scene within its own file.
 * This is a choice and isn’t required, but it does isolate internal changes/enhancements
 * to these specific “characters.”
 */
import { BoxGeometry, MeshPhongMaterial, Mesh, TextureLoader } from 'three'
import { Tween, Ease } from '@createjs/tweenjs'
import { bounceIn } from '../utilities/easeFix'

// Original image is copied from Smule website:
// https://www.smule.com/song/garnet-peridot-lets-fuse-steven-universe-scene-karaoke-lyrics/244819067_1445650/arrangement
import garnetSmule from '../textures/garnet-smule.jpg'

/**
 * The use of a JavaScript “class” is also a design choice.
 */
class Garnet {
  constructor(color) {
    const textureLoader = new TextureLoader()
    const texture = textureLoader.load(garnetSmule)

    this.geometry = new BoxGeometry()
    this.material = new MeshPhongMaterial({ color, map: texture })
    this.mesh = new Mesh(this.geometry, this.material)
  }

  // Makes Garnet do a “canned” stretch-like animation.
  flex() {
    // Tween is a convenient helper for doing completely independent autonomous animations.
    // See https://www.createjs.com/demos/tweenjs/tween_sparktable to get a visual on various
    // easing functions.
    //
    // Caution: Some easing functions aren’t built correctly and will produce errors. You can
    // copy the source code to use them.
    Tween.get(this.mesh.scale)
      .to({ x: 3 }, 750, Ease.sineInOut)
      .to({ x: 1 }, 1250, Ease.backOut)
      .to({ y: 4 }, 3000, Ease.elasticInOut)
      .to({ y: 1 }, 500) // No Ease means linear motion (our animator friends would call that boring).
  }

  // Makes Garnet realign with the axes, using Tween to make it smooth.
  reset() {
    Tween.get(this.mesh.rotation).to({ x: 0, y: 0, z: 0 }, 4000, bounceIn)
  }
}

export default Garnet
