import { BufferGeometry, BufferAttribute, MeshPhongMaterial, Mesh, Group, CylinderGeometry, MeshStandardMaterial, TextureLoader} from 'three'
import { BoxGeometry } from 'three/webgpu'
//Texture taken from Rob Tuytel, via https://polyhaven.com/a/plywood
import wood from '../textures/wood.jpg'

//Arrowhead geometry chosen to be faceted for obvious reasons, needs to be bladed to be a good arrowhead
const createArrowheadGeometry = () => {
//prettier-ignore
const ARROWHEAD_VERTICIES = [
[0,  1,  0],
[4,  0,  2],
[0, -1,  0],
[-4, 0,  2],
[0,  0, -4]
]

//prettier-ignore
const ARROWHEAD_VERTICIES_COLORS = [
    [  1.0,   1.0,   1.0],
    [  0.3,   0.3,   0.3]
]

//prettier-ignore                                                                    //When viewing the arrowhead from the rear:
const ARROWHEAD_POSITION = [
    ...ARROWHEAD_VERTICIES[0], ...ARROWHEAD_VERTICIES[2], ...ARROWHEAD_VERTICIES[1], //Back left
    ...ARROWHEAD_VERTICIES[0], ...ARROWHEAD_VERTICIES[3], ...ARROWHEAD_VERTICIES[2], //Back right
    ...ARROWHEAD_VERTICIES[4], ...ARROWHEAD_VERTICIES[0], ...ARROWHEAD_VERTICIES[1], //Upper left
    ...ARROWHEAD_VERTICIES[4], ...ARROWHEAD_VERTICIES[3], ...ARROWHEAD_VERTICIES[0], //Upper Right
    ...ARROWHEAD_VERTICIES[3], ...ARROWHEAD_VERTICIES[4], ...ARROWHEAD_VERTICIES[2], //Lower left
    ...ARROWHEAD_VERTICIES[4], ...ARROWHEAD_VERTICIES[1], ...ARROWHEAD_VERTICIES[2]  //Lower right
]

//prettier-ignore                                                                   //Simple coloring to better give the arrowtip the impression of being bladed
const ARROWHEAD_COLORS = [
    ...ARROWHEAD_VERTICIES_COLORS[1], ...ARROWHEAD_VERTICIES_COLORS[1], ...ARROWHEAD_VERTICIES_COLORS[1],
    ...ARROWHEAD_VERTICIES_COLORS[1], ...ARROWHEAD_VERTICIES_COLORS[1], ...ARROWHEAD_VERTICIES_COLORS[1],
    ...ARROWHEAD_VERTICIES_COLORS[0], ...ARROWHEAD_VERTICIES_COLORS[1], ...ARROWHEAD_VERTICIES_COLORS[1],
    ...ARROWHEAD_VERTICIES_COLORS[0], ...ARROWHEAD_VERTICIES_COLORS[1], ...ARROWHEAD_VERTICIES_COLORS[1],
    ...ARROWHEAD_VERTICIES_COLORS[1], ...ARROWHEAD_VERTICIES_COLORS[0], ...ARROWHEAD_VERTICIES_COLORS[1],
    ...ARROWHEAD_VERTICIES_COLORS[0], ...ARROWHEAD_VERTICIES_COLORS[1], ...ARROWHEAD_VERTICIES_COLORS[1],
]

const arrowheadGeometry = new BufferGeometry()
arrowheadGeometry.setAttribute('position', new BufferAttribute(new Float32Array(ARROWHEAD_POSITION), 3))

arrowheadGeometry.setAttribute('color', new BufferAttribute(new Float32Array(ARROWHEAD_COLORS), 3))

arrowheadGeometry.computeVertexNormals()
return arrowheadGeometry
}

class Arrow{
    constructor(){
        const arrowheadGeometry = createArrowheadGeometry()
        const arrowheadMesh = new Mesh(arrowheadGeometry, new MeshStandardMaterial({vertexColors: true, metalness: 1.0, roughness: 0.8}))
        
        arrowheadMesh.position.z = 5

        const textureLoader = new TextureLoader()
        const shaftTexture = textureLoader.load(wood)
        const shaftGeometry = new CylinderGeometry(.5, .5, 40, 10, 10)
        const shaftMaterial = new MeshStandardMaterial({ map: shaftTexture })
        const shaftMesh = new Mesh(shaftGeometry, shaftMaterial)
        shaftMesh.rotation.x = Math.PI/2
        shaftMesh.position.z = 24

        const fletchingGeometryOne = new BoxGeometry(.1, 4, 10)
        const fletchMeshOne = new Mesh(fletchingGeometryOne, new MeshStandardMaterial({color: 'red'}))
        fletchMeshOne.position.z = 37

        const fletchingGeometryTwo = new BoxGeometry(.1, 4, 10)
        const fletchMeshTwo = new Mesh(fletchingGeometryTwo, new MeshStandardMaterial({color: 'red'}))
        fletchMeshTwo.position.z = 37
        fletchMeshTwo.rotation.z = Math.PI/2

        this.group = new Group()
        this.group.add(arrowheadMesh)
        this.group.add(shaftMesh)
        this.group.add(fletchMeshOne)
        this.group.add(fletchMeshTwo)
    }
}

export default Arrow