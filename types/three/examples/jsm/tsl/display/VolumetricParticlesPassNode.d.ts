import { Camera, Node, PassNode, Renderer, Scene, TextureNode } from "three/webgpu";

/**
 * A render pass for all {@link VolumetricParticles} of a scene, like smoke and fire. They are only visible in this pass.
 *
 * ```js
 * const scenePass = pass( scene, camera );
 *
 * const smokePass = volumetricParticlesPass( scene, camera );
 * smokePass.depthNode = scenePass.getTextureNode( 'depth' );
 * smokePass.setResolutionScale( 0.5 );
 *
 * renderPipeline.outputNode = scenePass.mul( smokePass.a.oneMinus() ).add( smokePass );
 * ```
 *
 * The color is premultiplied, the alpha is how much of the scene is hidden.
 *
 * The particles are simulated once per frame. They are lit by the lights and the environment of the scene. If the pass
 * has layers, see {@link PassNode#setLayers}, only the particles and the lights on these layers are used. For every volume,
 * the brightest `SpotLight` or `DirectionalLight` is shadowed by the whole volume, the next four lights only by the part of
 * the volume around them. All other lights are not shadowed by the volume.
 *
 * There is no voxel grid and the particles do not need to be sorted:
 *
 * 1. Every particle is rendered as a point with 3D noise attached to it. The points are added up in an atlas of slices,
 * which divide the depth range of each volume as seen from the camera.
 * 2. What is lit is also added up from the point of view of the main light in a few planes that hold the accumulated
 * optical depth. For the other lights, it is accumulated by marching from the slices towards the light. This is the
 * self-shadowing of the volume.
 * 3. A single quad per volume marches through the slices from front to back, carves the billows out of the smooth
 * density with 3D noise and lights them.
 *
 * The volumes share the simulation and the render passes of all these steps.
 *
 * @augments PassNode
 * @three_import import {  } from 'three/addons/tsl/display/VolumetricParticlesPassNode.js';
 */
declare class VolumetricParticlesPassNode extends PassNode {
    /**
     * Constructs a new volumetric particles pass node.
     *
     * @param {Scene} scene - The scene with the particles.
     * @param {Camera} camera - The camera to render the scene with.
     */
    constructor(scene: Scene, camera: Camera);
    /**
     * This flag can be used for type testing.
     *
     * @type {boolean}
     * @readonly
     * @default true
     */
    readonly isVolumetricParticlesPassNode: boolean;
    /**
     * The depth of the scene that hides the volumes. It must be set before the pass is rendered for the first time.
     *
     * @type {?TextureNode}
     * @default null
     */
    depthNode: TextureNode | null;
    /**
     * The number of slices every volume is divided into, the resolution along the view direction. It is reduced
     * for volumes in the distance.
     *
     * @type {number}
     * @default 24
     */
    slices: number;
    /**
     * Whether the particles are simulated automatically. If set to `false`, {@link VolumetricParticlesPassNode#simulate}
     * must be called.
     *
     * @type {boolean}
     * @default true
     */
    autoUpdate: boolean;
    /**
     * Returns the amount of light in the range `[0, 1]` that reaches a point through the volumes. It can be used to cast
     * their shadow onto the scene, the light should be the brightest `SpotLight` or `DirectionalLight` of the volumes:
     *
     * ```js
     * spotLight.colorNode = Fn( () => smokePass.getTransmittance() );
     * ```
     *
     * @param {?Node<vec3>} [position=null] - The position in world space. By default, it is the position that is lit.
     * @return {Node<float>} The transmittance.
     */
    getTransmittance(position?: Node<"vec3"> | null): Node<"float">;
    /**
     * Simulates all visible particles. This is only required if {@link VolumetricParticlesPassNode#autoUpdate} is `false`,
     * or to develop the particles in several steps before they are seen for the first time.
     *
     * @param {Renderer} renderer - The renderer.
     * @param {number} delta - The time step in seconds.
     */
    simulate(renderer: Renderer, delta: number): void;
}

export default VolumetricParticlesPassNode;

export function volumetricParticlesPass(scene: Scene, camera: Camera): VolumetricParticlesPassNode;
