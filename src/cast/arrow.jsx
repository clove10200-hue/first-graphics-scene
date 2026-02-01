import { BufferGeometry, BufferAttribute, MeshPhongMaterial, Mesh, Group, CylinderGeometry, Cylindrical} from 'three'
import { PI } from 'three/tsl'
import { BoxGeometry } from 'three/webgpu'


const createArrowheadGeometry = () => {
//prettier-ignore
const ARROWHEAD_VERTICIES = [
[0,  2,  0],
[4,  0,  2],
[0, -2,  0],
[-4, 0,  2],
[0,  0, -4]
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

const arrowheadGeometry = new BufferGeometry()
arrowheadGeometry.setAttribute('position', new BufferAttribute(new Float32Array(ARROWHEAD_POSITION), 3))

arrowheadGeometry.computeVertexNormals()
return arrowheadGeometry
}

class Arrow{
    constructor(){
        const arrowheadGeometry = createArrowheadGeometry()
        const arrowheadMesh = new Mesh(arrowheadGeometry, new MeshPhongMaterial({color: 'white'}))
        arrowheadMesh.position.z = 5

        const shaftGeometry = new CylinderGeometry(.5, .5, 40, 10)
        const shaftMesh = new Mesh(shaftGeometry, new MeshPhongMaterial({color: 'green'}))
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