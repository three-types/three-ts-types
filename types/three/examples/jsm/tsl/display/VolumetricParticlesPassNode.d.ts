export default VolumetricParticlesPassNode;
export function volumetricParticlesPass(scene: Scene, camera: Camera): VolumetricParticlesPassNode;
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
    _frameId: number;
    _isCompiling: boolean;
    _turns: number;
    _rendererState: {};
    _particles: Map<any, any>;
    _volumes: any[];
    _lights: any[];
    _sliceTarget: RenderTarget;
    _occlusionTarget: RenderTarget;
    _lightTarget: RenderTarget;
    _sliceScene: Scene;
    _occlusionScene: Scene;
    _lightScene: Scene;
    _quads: Group;
    _sliceTexture: import("three/webgpu").TextureNode;
    _occlusionTexture: import("three/webgpu").TextureNode;
    _lightTexture: import("three/webgpu").TextureNode;
    _lightGrid: import("three/webgpu").UniformNode;
    _quadGeometry: PlaneGeometry;
    _sliceGeometry: BufferGeometry;
    _lightGeometry: BufferGeometry;
    _castsShadow: boolean;
    _shadowCount: import("three/webgpu").UniformNode;
    _shadowMatrices: import("three/webgpu").UniformNode;
    _shadowTiles: import("three/webgpu").UniformNode;
    _renderVolume: (object: any, currentScene: any, ...parameters: any[]) => void;
    _renderer: any;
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
    getTransmittance(position?: Node<any> | null): Node<any>;
    /**
     * Simulates all visible particles. This is only required if {@link VolumetricParticlesPassNode#autoUpdate} is `false`,
     * or to develop the particles in several steps before they are seen for the first time.
     *
     * @param {Renderer} renderer - The renderer.
     * @param {number} delta - The time step in seconds.
     */
    simulate(renderer: Renderer, delta: number): void;
    /**
     * Precompiles the pass, including the simulation.
     *
     * @async
     * @param {Renderer} renderer - The renderer.
     * @param {Renderer~CompileOptions} [options] - The compile options.
     * @return {Promise} A Promise that resolves when the compile has been finished.
     */
    compileAsync(renderer: Renderer, options: any): Promise<any>;
    /**
     * Renders the volumes once per frame.
     *
     * @param {NodeFrame} frame - The current node frame.
     */
    updateBefore(frame: NodeFrame): void;
    /**
     * Updates the simulation and the shadows. This happens before the scene is rendered if it is shadowed by the volumes.
     *
     * @private
     * @param {NodeFrame} frame - The current node frame.
     */
    private _update;
    /**
     * Finds the particles and the lights of the scene and updates the volumes.
     *
     * @private
     */
    private _updateVolumes;
    /**
     * Collects the particles and the lights. Particles that are a child of other ones belong to the same volume. They are
     * also collected if they are not visible, so the shaders of the volume do not change.
     *
     * @private
     * @param {Object3D} object - The object to start from.
     * @param {boolean} visible - Whether the parent is visible.
     * @param {?Particles} root - The particles the object is a child of.
     */
    private _project;
    /**
     * Returns the simulation of an object.
     *
     * @private
     * @param {VolumetricParticles} object - The object.
     * @return {Particles} The simulation.
     */
    private _getParticles;
    /**
     * Simulates the particles in a single compute pass. The ones that are not seen are paused.
     *
     * @private
     * @param {Renderer} renderer - The renderer.
     * @param {number} delta - The time step in seconds.
     * @param {number} [frameId] - The current frame. Several passes can render the same particles, but simulate them only once.
     */
    private _simulate;
    /**
     * Renders the points into the planes seen from the main light of every volume. The shadows inside of the volumes are
     * soft and change slowly, so they are reused in every other frame.
     *
     * @private
     * @param {Renderer} renderer - The renderer.
     */
    private _renderLight;
    /**
     * Renders the points into the slices seen from the camera, and the density between them and the lights.
     *
     * @private
     * @param {Renderer} renderer - The renderer.
     */
    private _renderSlices;
    /**
     * Arranges the slices of the volumes in the atlas.
     *
     * @private
     * @param {Array<Volume>} volumes - The volumes on the screen.
     * @param {number} scale - The scale of the resolution.
     * @return {boolean} Whether the volumes fit into the atlas.
     */
    private _updateAtlas;
    /**
     * Returns the optical depth between the main light of a volume and a point.
     *
     * @private
     * @param {Node<vec3>} position - The position in world space.
     * @param {Node<mat4>} lightMatrix - The view projection matrix of the light.
     * @param {Node<vec4>} lightTile - The tile of the volume and the range of the planes.
     * @return {Node<float>} The optical depth.
     */
    private _getLightDepth;
}
import { Scene } from "three/webgpu";
import { PassNode } from "three/webgpu";
import { RenderTarget } from "three/webgpu";
import { Group } from "three/webgpu";
import { PlaneGeometry } from "three/webgpu";
import { BufferGeometry } from "three/webgpu";
