/**
 * The motion and the look of {@link VolumetricParticles}.
 *
 * All nodes that depend on the particles are a `Fn()` whose parameter is an object with the inputs.
 *
 * `emitNode` and `updateNode` define how the particles are born and how they move.
 *
 * `positionNode`, `radiusNode`, `densityNode` and `valueNode` define a single particle. They are called with the
 * `position`, `velocity`, `age` (normalized), `life` (in seconds), `data` and `seed` (a constant random value) of the particle.
 *
 * `colorNode`, `emissiveNode` and `shapeNode` define the volume that is made of all particles. They are called
 * with the `position` in world space, the `density` of the volume and the `value` of the particles there:
 *
 * ```js
 * const material = new VolumetricParticlesMaterial( { density: 2 } );
 * material.radiusNode = Fn( ( { age } ) => age.mul( 0.5 ).add( 0.1 ) );
 * material.colorNode = color( 0x8844ff );
 * material.emissiveNode = Fn( ( { value } ) => mix( color( 0x2200ff ), color( 0xff44aa ), value ) );
 * ```
 *
 * A node like `color()` can be used directly if it does not depend on the inputs.
 *
 * If `lights` is set to `false`, the volume is not lit, casts no shadow and is only visible because of its emission.
 *
 * All properties can be set in the constructor. If a node changes after the particles were rendered for the first time,
 * `needsUpdate` must be set to `true`.
 *
 * @augments NodeMaterial
 * @three_import import { VolumetricParticlesMaterial } from 'three/addons/materials/VolumetricParticlesMaterial.js';
 */
export class VolumetricParticlesMaterial extends NodeMaterial {
    /**
     * Constructs a new volumetric particles material.
     *
     * @param {Object} [parameters] - The configuration parameter.
     */
    constructor(parameters?: Object);
    /**
     * This flag can be used for type testing.
     *
     * @type {boolean}
     * @readonly
     * @default true
     */
    readonly isVolumetricParticlesMaterial: boolean;
    /**
     * The albedo of the volume.
     *
     * @type {Color}
     * @default (1,1,1)
     */
    color: Color;
    /**
     * The density of the volume, higher values make it opaque.
     *
     * @type {number}
     * @default 1
     */
    density: number;
    /**
     * The amount of detail, from smooth (`0`) to fully detailed (`1`).
     *
     * @type {number}
     * @default 0.75
     */
    detail: number;
    /**
     * The frequency of the detail. Higher values create smaller features.
     *
     * @type {number}
     * @default 1
     */
    detailScale: number;
    /**
     * The amount of light absorbed on its way through the volume.
     *
     * @type {number}
     * @default 1
     */
    shadowIntensity: number;
    /**
     * How much a particle is stretched along its motion, relative to its speed. `needsUpdate` must be
     * set to `true` if it changes from or to `0`.
     *
     * @type {number}
     * @default 0
     */
    stretch: number;
    /**
     * Initializes a particle. The function is called with the variables to assign, `position` and `velocity` (both in the
     * local space of the object), `life` in seconds and `data`, a `vec4` for any custom state, as well as `random()`, which
     * returns a new random value in the range `[0, 1)` for every call.
     *
     * @type {?FunctionNode}
     * @default null
     */
    emitNode: FunctionNode | null;
    /**
     * Updates a living particle. The function is called with the variables `position` and `velocity` (both in world space) and
     * `data`, as well as the read-only values `age` (normalized), `life`, `delta` (both in seconds) and `origin`, the world
     * position of the object. The velocity is added to the position afterwards.
     *
     * @type {?FunctionNode}
     * @default null
     */
    updateNode: FunctionNode | null;
    /**
     * The world space radius of a particle.
     *
     * @type {?(FunctionNode<float>|Node<float>)}
     * @default null
     */
    radiusNode: (FunctionNode<any> | Node<any>) | null;
    /**
     * The density of a particle per world unit, which is multiplied by `density`.
     *
     * @type {?(FunctionNode<float>|Node<float>)}
     * @default null
     */
    densityNode: (FunctionNode<any> | Node<any>) | null;
    /**
     * A value of a particle in the range `[0, 1]` that can be used for the look of the volume, like the heat of a
     * flame. By default, it is the age.
     *
     * @type {?(FunctionNode<float>|Node<float>)}
     * @default null
     */
    valueNode: (FunctionNode<any> | Node<any>) | null;
    /**
     * The light emitted by the volume.
     *
     * @type {?(FunctionNode<vec3>|Node<vec3>)}
     * @default null
     */
    emissiveNode: (FunctionNode<any> | Node<any>) | null;
    /**
     * Shapes the volume, the density is multiplied by the result.
     *
     * @type {?(FunctionNode<float>|Node<float>)}
     * @default null
     */
    shapeNode: (FunctionNode<any> | Node<any>) | null;
    /**
     * Setups the birth of a particle by assigning its variables.
     *
     * @param {Object} particle - The variables of the particle and `random()`.
     */
    setupEmit(particle: Object): void;
    /**
     * Setups the motion of a living particle by assigning its variables.
     *
     * @param {Object} particle - The variables of the particle, the time step and the origin.
     */
    setupUpdate(particle: Object): void;
    /**
     * Setups the position where a particle is rendered.
     *
     * @param {Object} particle - The nodes of the particle.
     * @return {Node<vec3>} The position in world space.
     */
    setupParticlePosition(particle: Object): Node<any>;
    /**
     * Setups the radius of a particle.
     *
     * @param {Object} particle - The nodes of the particle.
     * @return {Node<float>} The radius.
     */
    setupRadius(particle: Object): Node<any>;
    /**
     * Setups the density of a particle.
     *
     * @param {Object} particle - The nodes of the particle.
     * @return {Node<float>} The density.
     */
    setupDensity(particle: Object): Node<any>;
    /**
     * Setups the value of a particle.
     *
     * @param {Object} particle - The nodes of the particle.
     * @return {Node<float>} The value.
     */
    setupValue(particle: Object): Node<any>;
    /**
     * Setups the density inside of a particle. It is called in the fragment stage of the points that are added
     * up in the slices.
     *
     * @param {Object} inputs - The inputs.
     * @param {Node<vec2>} inputs.corner - The position inside of the particle, the unit circle is its outline.
     * @param {Node<float>} inputs.radius - The radius.
     * @param {Node<float>} inputs.age - The normalized age.
     * @param {Node<vec3>} inputs.seed - Random values.
     * @param {Node<float>} inputs.stretch - The stretch of the particle.
     * @return {{density: Node<float>, value: ?Node<float>, height: Node<float>, lump: Node<float>}} The density, an optional factor
     * for the value of the particle, as well as the height and the noise that define the depth of the pixel.
     */
    setupPoint(inputs: {
        corner: Node<vec2>;
        radius: Node<any>;
        age: Node<any>;
        seed: Node<any>;
        stretch: Node<any>;
    }): {
        density: Node<any>;
        value: Node<any> | null;
        height: Node<any>;
        lump: Node<any>;
    };
    /**
     * Setups the position where the detail of the volume is sampled, by default the position in world space. It can be
     * overwritten to turn the detail along with the particles.
     *
     * @param {Object} inputs - The position, density and value of the volume.
     * @return {Node<vec3>} The position.
     */
    setupDetailPosition(inputs: Object): Node<any>;
    /**
     * Setups the shape of the volume that is made of all particles.
     *
     * @param {Object} inputs - The inputs.
     * @param {Node<vec3>} inputs.position - The position in world space.
     * @param {Node<float>} inputs.density - The density.
     * @param {Node<float>} inputs.value - The value of the particles.
     * @return {{shape: Node<float>, value: Node<float>, ridge: ?Node<float>, getRelief: ?Function}} The factor for the density, the
     * value for the color and the emission, the optical depth of small details and a function that returns an offset for the normal.
     */
    setupShape(inputs: {
        position: Node<any>;
        density: Node<any>;
        value: Node<any>;
    }): {
        shape: Node<any>;
        value: Node<any>;
        ridge: Node<any> | null;
        getRelief: Function | null;
    };
    /**
     * Setups the albedo.
     *
     * @param {Object} inputs - The position, density and value of the volume.
     * @return {Node<vec3>} The albedo.
     */
    setupColor(inputs: Object): Node<any>;
    /**
     * Setups the emitted light.
     *
     * @param {Object} inputs - The position, density and value of the volume.
     * @return {?Node<vec3>} The emitted light.
     */
    setupEmission(inputs: Object): Node<any> | null;
    /**
     * Setups the light of the scene that is scattered towards the camera. It is called for every light.
     *
     * @param {Object} inputs - The inputs.
     * @param {Node<vec3>} inputs.position - The position in world space.
     * @param {Node<vec3>} inputs.rayDirection - The normalized view direction.
     * @param {Node<vec3>} inputs.normal - The normal of the volume in world space.
     * @param {Node<float>} inputs.density - The optical depth of the volume around the position.
     * @param {Node<float>} inputs.ridge - The difference of optical depth caused by small details.
     * @param {Node<float>} inputs.lightDepth - The optical depth of the volume in front of the light, including `shadowIntensity`.
     * @param {Node<vec3>} inputs.lightDirection - The normalized direction towards the light in world space.
     * @param {Node<vec3>} inputs.lightColor - The color of the light that arrives at the position, without the shadow of the volume.
     * @param {?Light} inputs.light - The light, or `null` if the node represents several lights.
     * @return {Node<vec3>} The scattered light.
     */
    setupDirectLight(
        { position, rayDirection, normal, density, ridge, lightDepth, lightDirection, lightColor, light }: {
            position: Node<any>;
            rayDirection: Node<any>;
            normal: Node<any>;
            density: Node<any>;
            ridge: Node<any>;
            lightDepth: Node<any>;
            lightDirection: Node<any>;
            lightColor: Node<any>;
            light: Light | null;
        },
    ): Node<any>;
    /**
     * Deforms the outline of a particle, so it never looks like a ball, and samples the noise on the surface of a
     * sphere that belongs to it.
     *
     * @private
     * @param {Object} inputs - The inputs of the point.
     * @param {number} frequency - The frequency of the noise.
     * @param {number} rise - How much the noise moves along the particle over its life.
     * @param {Node<float>|number} roughness - The weight of the finer noise.
     * @return {Object} The falloff towards the outline, the height of the sphere and the noise.
     */
    private _setupPointNoise;
}
import { NodeMaterial } from "three/webgpu";
import { Color } from "three/webgpu";
