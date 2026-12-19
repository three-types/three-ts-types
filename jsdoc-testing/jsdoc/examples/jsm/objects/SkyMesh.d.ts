/**
 * Represents a skydome for scene backgrounds. Based on [A Practical Analytic Model for Daylight](https://www.researchgate.net/publication/220720443_A_Practical_Analytic_Model_for_Daylight)
 * aka The Preetham Model, the de facto standard for analytical skydomes.
 *
 * Note that this class can only be used with {@link WebGPURenderer}.
 * When using {@link WebGLRenderer}, use {@link Sky}.
 *
 * More references:
 *
 * - {@link http://simonwallner.at/project/atmospheric-scattering/}
 * - {@link http://blenderartists.org/forum/showthread.php?245954-preethams-sky-impementation-HDR}
 *
 * ```js
 * const sky = new SkyMesh();
 * sky.scale.setScalar( 10000 );
 * scene.add( sky );
 * ```
 *
 * It can be useful to hide the sun disc when generating an environment map to avoid artifacts
 *
 * ```js
 * // disable before rendering environment map
 * sky.showSunDisc.value = false;
 * // ...
 * // re-enable before scene sky box rendering
 * sky.showSunDisc.value = true;
 * ```
 *
 * @augments Mesh
 * @three_import import { SkyMesh } from 'three/addons/objects/SkyMesh.js';
 */
export class SkyMesh extends Mesh {
    /**
     * Constructs a new skydome.
     */
    constructor();
    /**
     * The sky drawn by the skydome, in the view direction. Its uniforms are also available on the skydome.
     *
     * @type {SkyNode}
     */
    skyNode: SkyNode;
    /**
     * The atmospheric turbidity which controls the amount of haze.
     * Higher values produce a hazier sky.
     *
     * @type {UniformNode<float>}
     * @deprecated since r188. Multiply {@link SkyMesh#mieCoefficient} by turbidity / 2 instead.
     */
    turbidity: UniformNode<any>;
    /**
     * The strength of Rayleigh scattering by air molecules
     * which is responsible for the blue color of the sky.
     * Higher values produce a brighter sky.
     *
     * @type {UniformNode<float>}
     */
    rayleigh: UniformNode<any>;
    /**
     * The strength of Mie scattering by aerosol particles
     * which controls the intensity of the glow around the sun.
     * Higher values produce a brighter glow.
     *
     * @type {UniformNode<float>}
     */
    mieCoefficient: UniformNode<any>;
    /**
     * The directionality of Mie scattering which controls
     * the size of the glow around the sun. Values closer to `1`
     * produce a smaller and more concentrated halo.
     *
     * @type {UniformNode<float>}
     */
    mieDirectionalG: UniformNode<any>;
    /**
     * How much more directional Mie scattering is for blue than for red.
     * Blue uses {@link SkyMesh#mieDirectionalG} plus this value, red uses
     * it minus this value. Dust grains like those on Mars scatter blue
     * into a tighter halo around the sun, which turns sunsets blue.
     *
     * @type {UniformNode<float>}
     */
    mieDirectionalGSpread: UniformNode<any>;
    /**
     * The color of Mie scattering which defines the spectrum of
     * the haze around the sun and along the horizon. The default
     * value represents the atmosphere of Earth.
     *
     * @type {UniformNode<vec3>}
     */
    mieColor: UniformNode<any>;
    /**
     * The albedo of aerosol particles, the part of the light they scatter
     * instead of absorbing. White particles absorb nothing, like the haze
     * on Earth. Tinted particles, like the dust on Mars, give the haze
     * their color.
     *
     * @type {UniformNode<vec3>}
     */
    mieAlbedo: UniformNode<any>;
    /**
     * The strength of atmospheric absorption. Higher values remove
     * more of {@link SkyMesh#absorptionColor} from the sunlight and
     * tint the sky in the complementary color.
     *
     * @type {UniformNode<float>}
     */
    absorptionScale: UniformNode<any>;
    /**
     * The wavelengths absorbed by the atmosphere along the path of
     * the sunlight. The default value represents the ozone layer
     * of Earth.
     *
     * @type {UniformNode<vec3>}
     */
    absorptionColor: UniformNode<any>;
    /**
     * The sun position uniform.
     *
     * @type {UniformNode<vec3>}
     */
    sunPosition: UniformNode<any>;
    /**
     * The size of the sun disc relative to the sun seen from Earth.
     *
     * @type {UniformNode<float>}
     */
    sunSize: UniformNode<any>;
    /**
     * The cloud scale uniform.
     *
     * @type {UniformNode<float>}
     */
    cloudScale: UniformNode<any>;
    /**
     * The cloud speed uniform.
     *
     * @type {UniformNode<float>}
     */
    cloudSpeed: UniformNode<any>;
    /**
     * The cloud coverage uniform.
     *
     * @type {UniformNode<float>}
     */
    cloudCoverage: UniformNode<any>;
    /**
     * The cloud density uniform.
     *
     * @type {UniformNode<float>}
     */
    cloudDensity: UniformNode<any>;
    /**
     * The cloud elevation uniform.
     *
     * @type {UniformNode<float>}
     */
    cloudElevation: UniformNode<any>;
    /**
     * Whether to render the solar disc.
     *
     * @type {UniformNode<float>}
     */
    showSunDisc: UniformNode<any>;
    /**
     * This flag can be used for type testing.
     *
     * @type {boolean}
     * @readonly
     * @default true
     * @deprecated Use isSkyMesh instead.
     */
    readonly isSky: boolean;
    /**
     * This flag can be used for type testing.
     *
     * @type {boolean}
     * @readonly
     * @default true
     */
    readonly isSkyMesh: boolean;
}
/**
 * The sky in a given direction, as drawn by {@link SkyMesh}. It can be sampled by direction on its own, for example to
 * render an environment map.
 *
 * ```js
 * const skyNode = sky( directionNode );
 * skyNode.sunPosition.value.copy( sunDirection );
 * material.colorNode = skyNode;
 * ```
 *
 * @augments Node
 * @three_import import { sky } from 'three/addons/objects/SkyMesh.js';
 */
export class SkyNode extends Node {
    /**
     * Constructs a new sky node.
     *
     * @param {Node<vec3>} directionNode - The direction to sample the sky in.
     */
    constructor(directionNode: Node<any>);
    /**
     * The direction to sample the sky in.
     *
     * @type {Node<vec3>}
     */
    directionNode: Node<any>;
    /**
     * The atmospheric turbidity which controls the amount of haze.
     * Higher values produce a hazier sky.
     *
     * @type {UniformNode<float>}
     * @deprecated since r188. Multiply {@link SkyMesh#mieCoefficient} by turbidity / 2 instead.
     */
    turbidity: UniformNode<any>;
    /**
     * The strength of Rayleigh scattering by air molecules
     * which is responsible for the blue color of the sky.
     * Higher values produce a brighter sky.
     *
     * @type {UniformNode<float>}
     */
    rayleigh: UniformNode<any>;
    /**
     * The strength of Mie scattering by aerosol particles
     * which controls the intensity of the glow around the sun.
     * Higher values produce a brighter glow.
     *
     * @type {UniformNode<float>}
     */
    mieCoefficient: UniformNode<any>;
    /**
     * The directionality of Mie scattering which controls
     * the size of the glow around the sun. Values closer to `1`
     * produce a smaller and more concentrated halo.
     *
     * @type {UniformNode<float>}
     */
    mieDirectionalG: UniformNode<any>;
    /**
     * How much more directional Mie scattering is for blue than for red.
     * Blue uses {@link SkyMesh#mieDirectionalG} plus this value, red uses
     * it minus this value. Dust grains like those on Mars scatter blue
     * into a tighter halo around the sun, which turns sunsets blue.
     *
     * @type {UniformNode<float>}
     */
    mieDirectionalGSpread: UniformNode<any>;
    /**
     * The color of Mie scattering which defines the spectrum of
     * the haze around the sun and along the horizon. The default
     * value represents the atmosphere of Earth.
     *
     * @type {UniformNode<vec3>}
     */
    mieColor: UniformNode<any>;
    /**
     * The albedo of aerosol particles, the part of the light they scatter
     * instead of absorbing. White particles absorb nothing, like the haze
     * on Earth. Tinted particles, like the dust on Mars, give the haze
     * their color.
     *
     * @type {UniformNode<vec3>}
     */
    mieAlbedo: UniformNode<any>;
    /**
     * The strength of atmospheric absorption. Higher values remove
     * more of {@link SkyMesh#absorptionColor} from the sunlight and
     * tint the sky in the complementary color.
     *
     * @type {UniformNode<float>}
     */
    absorptionScale: UniformNode<any>;
    /**
     * The wavelengths absorbed by the atmosphere along the path of
     * the sunlight. The default value represents the ozone layer
     * of Earth.
     *
     * @type {UniformNode<vec3>}
     */
    absorptionColor: UniformNode<any>;
    /**
     * The sun position uniform.
     *
     * @type {UniformNode<vec3>}
     */
    sunPosition: UniformNode<any>;
    /**
     * The size of the sun disc relative to the sun seen from Earth.
     *
     * @type {UniformNode<float>}
     */
    sunSize: UniformNode<any>;
    /**
     * The cloud scale uniform.
     *
     * @type {UniformNode<float>}
     */
    cloudScale: UniformNode<any>;
    /**
     * The cloud speed uniform.
     *
     * @type {UniformNode<float>}
     */
    cloudSpeed: UniformNode<any>;
    /**
     * The cloud coverage uniform.
     *
     * @type {UniformNode<float>}
     */
    cloudCoverage: UniformNode<any>;
    /**
     * The cloud density uniform.
     *
     * @type {UniformNode<float>}
     */
    cloudDensity: UniformNode<any>;
    /**
     * The cloud elevation uniform.
     *
     * @type {UniformNode<float>}
     */
    cloudElevation: UniformNode<any>;
    /**
     * Whether to render the solar disc.
     *
     * @type {UniformNode<float>}
     */
    showSunDisc: UniformNode<any>;
    /**
     * The node holding the baked cloud noise.
     *
     * @private
     * @type {RTTNode}
     */
    private _noiseTexture;
    setup(): void;
}
/**
 * TSL function that creates a sky node, sampling the sky in the given direction.
 *
 * @tsl
 * @function
 * @param {Node<vec3>} directionNode - The direction to sample the sky in.
 * @returns {SkyNode}
 */
export function sky(directionNode: Node<any>): SkyNode;
import { Mesh } from 'three/webgpu';
import { Node } from 'three/webgpu';
