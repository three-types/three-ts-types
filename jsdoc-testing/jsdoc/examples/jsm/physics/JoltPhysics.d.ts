/**
 * @classdesc Can be used to include Jolt as a Physics engine into
 * `three.js` apps. The API can be initialized via:
 * ```js
 * const physics = await JoltPhysics();
 * ```
 * The component automatically imports Jolt from a CDN so make sure
 * to use the component with an active Internet connection.
 *
 * @name JoltPhysics
 * @class
 * @hideconstructor
 * @three_import import { JoltPhysics } from 'three/addons/physics/JoltPhysics.js';
 */
export function JoltPhysics(): Promise<{
    /**
     * Adds the given scene to this physics simulation. Only meshes with a
     * `physics` object in their {@link Object3D#userData} field will be honored.
     * The object can be used to store the mass, restitution, friction, linear damping and
     * angular damping of the mesh. E.g.:
     * ```js
     * box.userData.physics = { mass: 1, restitution: 0, friction: 0.5, linearDamping: 0.1, angularDamping: 0.1 };
     * ```
     *
     * @method
     * @name JoltPhysics#addScene
     * @param {Object3D} scene The scene or any type of 3D object to add.
     */
    addScene: (scene: any) => void;
    /**
     * Adds the given mesh to this physics simulation.
     *
     * @method
     * @name JoltPhysics#addMesh
     * @param {Mesh} mesh The mesh to add.
     * @param {number} [mass=0] The mass in kg of the mesh.
     * @param {number} [restitution=0] The restitution of the mesh, usually from 0 to 1. Represents how "bouncy" objects are when they collide with each other.
     * @param {number} [friction=0.2] The friction of the mesh, usually from 0 to 1.
     * @param {number} [linearDamping=0.05] The linear damping of the mesh. Represents how quickly its translation slows down.
     * @param {number} [angularDamping=0.05] The angular damping of the mesh. Represents how quickly its rotation slows down.
     */
    addMesh: (mesh: any, mass?: number, restitution?: number, friction?: number, linearDamping?: number, angularDamping?: number) => void;
    /**
     * Set the position of the given mesh which is part of the physics simulation. Calling this
     * method will reset the current simulated velocity of the mesh.
     *
     * @method
     * @name JoltPhysics#setMeshPosition
     * @param {Mesh} mesh The mesh to update the position for.
     * @param {Vector3} position - The new position.
     * @param {number} [index=0] - If the mesh is instanced, the index represents the instanced ID.
     */
    setMeshPosition: (mesh: any, position: any, index?: number) => void;
    setMeshVelocity: () => void;
}>;
export class JoltPhysics {
}
