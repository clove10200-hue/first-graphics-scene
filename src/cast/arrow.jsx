import { BufferGeometry, BufferAttribute, MeshPhongMaterial, Mesh, Group, CylinderGeometry, MeshStandardMaterial, TextureLoader} from 'three'
import { BoxGeometry } from 'three/webgpu'
//Texture taken from Rob Tuytel, via https://polyhaven.com/a/plywood
import wood from '../textures/wood.jpg'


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
    [  0.3,   0.3,   0.3],
    [  0.3,   0.3,   0.3],
    [  0.3,   0.3,   0.3],
    [  0.3,   0.3,   0.3],
    [  1.0,   1.0,   1.0]
]

//prettier-ignore
const ARROWHEAD_POSITION = [
    ...ARROWHEAD_VERTICIES[0], ...ARROWHEAD_VERTICIES[2], ...ARROWHEAD_VERTICIES[1],
    ...ARROWHEAD_VERTICIES[0], ...ARROWHEAD_VERTICIES[3], ...ARROWHEAD_VERTICIES[2],
    ...ARROWHEAD_VERTICIES[4], ...ARROWHEAD_VERTICIES[0], ...ARROWHEAD_VERTICIES[1],
    ...ARROWHEAD_VERTICIES[4], ...ARROWHEAD_VERTICIES[3], ...ARROWHEAD_VERTICIES[0],
    ...ARROWHEAD_VERTICIES[3], ...ARROWHEAD_VERTICIES[4], ...ARROWHEAD_VERTICIES[2],
    ...ARROWHEAD_VERTICIES[4], ...ARROWHEAD_VERTICIES[1], ...ARROWHEAD_VERTICIES[2]
]

const ARROWHEAD_COLORS = [
    ...ARROWHEAD_VERTICIES_COLORS[0], ...ARROWHEAD_VERTICIES_COLORS[2], ...ARROWHEAD_VERTICIES[1],
    ...ARROWHEAD_VERTICIES_COLORS[0], ...ARROWHEAD_VERTICIES_COLORS[3], ...ARROWHEAD_VERTICIES[2],
    ...ARROWHEAD_VERTICIES_COLORS[4], ...ARROWHEAD_VERTICIES_COLORS[0], ...ARROWHEAD_VERTICIES[1],
    ...ARROWHEAD_VERTICIES_COLORS[4], ...ARROWHEAD_VERTICIES_COLORS[3], ...ARROWHEAD_VERTICIES[0],
    ...ARROWHEAD_VERTICIES_COLORS[3], ...ARROWHEAD_VERTICIES_COLORS[4], ...ARROWHEAD_VERTICIES[2],
    ...ARROWHEAD_VERTICIES_COLORS[4], ...ARROWHEAD_VERTICIES_COLORS[1], ...ARROWHEAD_VERTICIES[2],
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
        const arrowheadMesh = new Mesh(arrowheadGeometry, new MeshStandardMaterial({vertexColors: true, metalness: 1.0, roughness: 0.2}))
        
        arrowheadMesh.position.z = 5

        const textureLoader = new TextureLoader()
        const shaftTexture = textureLoader.load(wood)
        const shaftGeometry = new CylinderGeometry(.5, .5, 40, 10, 10)
        const shaftMaterial = new MeshStandardMaterial({ map: shaftTexture })
        const shaftMesh = new Mesh(shaftGeometry, shaftMaterial)
        shaftMesh.rotation.x = 1.5708
        shaftMesh.position.z = 24

        const fletchingGeometryOne = new BoxGeometry(.1, 4, 10)
        const fletchMeshOne = new Mesh(fletchingGeometryOne, new MeshPhongMaterial({color: 'red'}))
        fletchMeshOne.position.z = 37

        const fletchingGeometryTwo = new BoxGeometry(.1, 4, 10)
        const fletchMeshTwo = new Mesh(fletchingGeometryTwo, new MeshPhongMaterial({color: 'red'}))
        fletchMeshTwo.position.z = 37
        fletchMeshTwo.rotation.z = 1.5708

        this.group = new Group()
        this.group.add(arrowheadMesh)
        this.group.add(shaftMesh)
        this.group.add(fletchMeshOne)
        this.group.add(fletchMeshTwo)
    }
}

export default Arrow