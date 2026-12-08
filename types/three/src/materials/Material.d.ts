/**
 * Abstract base class for materials.
 *
 * Materials define the appearance of renderable 3D objects.
 *
 * @abstract
 * @augments EventDispatcher
 */
export class Material extends EventDispatcher {
    /**
     * This flag can be used for type testing.
     *
     * @type {boolean}
     * @readonly
     * @default true
     */
    readonly isMaterial: boolean;
    /**
     * The UUID of the material.
     *
     * @type {string}
     * @readonly
     */
    readonly uuid: string;
    /**
     * The name of the material.
     *
     * @type {string}
     */
    name: string;
    /**
     * The type property is used for detecting the object type
     * in context of serialization/deserialization.
     *
     * @type {string}
     * @readonly
     */
    readonly type: string;
    /**
     * Defines the blending type of the material.
     *
     * It must be set to `CustomBlending` if custom blending properties like
     * {@link Material#blendSrc}, {@link Material#blendDst} or {@link Material#blendEquation}
     * should have any effect.
     *
     * `SubtractiveBlending` and `MultiplyBlending` require {@link Material#premultipliedAlpha}
     * to be `true`.
     *
     * @type {(NoBlending|NormalBlending|AdditiveBlending|SubtractiveBlending|MultiplyBlending|CustomBlending)}
     * @default NormalBlending
     */
    blending: NoBlending | number | AdditiveBlending | SubtractiveBlending | MultiplyBlending | CustomBlending;
    /**
     * Defines which side of faces will be rendered - front, back or both.
     *
     * @type {(FrontSide|BackSide|DoubleSide)}
     * @default FrontSide
     */
    side: number | BackSide | DoubleSide;
    /**
     * If set to `true`, vertex colors should be used.
     *
     * The engine supports RGB and RGBA vertex colors depending on whether a three (RGB) or
     * four (RGBA) component color buffer attribute is used.
     *
     * @type {boolean}
     * @default false
     */
    vertexColors: boolean;
    /**
     * Defines how transparent the material is.
     * A value of `0.0` indicates fully transparent, `1.0` is fully opaque.
     *
     * If the {@link Material#transparent} is not set to `true`,
     * the material will remain fully opaque and this value will only affect its color.
     *
     * @type {number}
     * @default 1
     */
    opacity: number;
    /**
     * Defines whether this material is transparent. This has an effect on
     * rendering as transparent objects need special treatment and are rendered
     * after non-transparent objects.
     *
     * When set to true, the extent to which the material is transparent is
     * controlled by {@link Material#opacity}.
     *
     * @type {boolean}
     * @default false
     */
    transparent: boolean;
    /**
     * Enables alpha hashed transparency, an alternative to {@link Material#transparent} or
     * {@link Material#alphaTest}. The material will not be rendered if opacity is lower than
     * a random threshold. Randomization introduces some grain or noise, but approximates alpha
     * blending without the associated problems of sorting. Using TAA can reduce the resulting noise.
     *
     * @type {boolean}
     * @default false
     */
    alphaHash: boolean;
    /**
     * Defines the blending source factor.
     *
     * @type {(ZeroFactor|OneFactor|SrcColorFactor|OneMinusSrcColorFactor|SrcAlphaFactor|OneMinusSrcAlphaFactor|DstAlphaFactor|OneMinusDstAlphaFactor|DstColorFactor|OneMinusDstColorFactor|SrcAlphaSaturateFactor|ConstantColorFactor|OneMinusConstantColorFactor|ConstantAlphaFactor|OneMinusConstantAlphaFactor)}
     * @default SrcAlphaFactor
     */
    blendSrc:
        | ZeroFactor
        | OneFactor
        | SrcColorFactor
        | OneMinusSrcColorFactor
        | number
        | number
        | DstAlphaFactor
        | OneMinusDstAlphaFactor
        | DstColorFactor
        | OneMinusDstColorFactor
        | SrcAlphaSaturateFactor
        | ConstantColorFactor
        | OneMinusConstantColorFactor
        | ConstantAlphaFactor
        | OneMinusConstantAlphaFactor;
    /**
     * Defines the blending destination factor.
     *
     * @type {(ZeroFactor|OneFactor|SrcColorFactor|OneMinusSrcColorFactor|SrcAlphaFactor|OneMinusSrcAlphaFactor|DstAlphaFactor|OneMinusDstAlphaFactor|DstColorFactor|OneMinusDstColorFactor|SrcAlphaSaturateFactor|ConstantColorFactor|OneMinusConstantColorFactor|ConstantAlphaFactor|OneMinusConstantAlphaFactor)}
     * @default OneMinusSrcAlphaFactor
     */
    blendDst:
        | ZeroFactor
        | OneFactor
        | SrcColorFactor
        | OneMinusSrcColorFactor
        | number
        | number
        | DstAlphaFactor
        | OneMinusDstAlphaFactor
        | DstColorFactor
        | OneMinusDstColorFactor
        | SrcAlphaSaturateFactor
        | ConstantColorFactor
        | OneMinusConstantColorFactor
        | ConstantAlphaFactor
        | OneMinusConstantAlphaFactor;
    /**
     * Defines the blending equation.
     *
     * @type {(AddEquation|SubtractEquation|ReverseSubtractEquation|MinEquation|MaxEquation)}
     * @default AddEquation
     */
    blendEquation: number | SubtractEquation | ReverseSubtractEquation | MinEquation | MaxEquation;
    /**
     * Defines the blending source alpha factor.
     *
     * @type {?(ZeroFactor|OneFactor|SrcColorFactor|OneMinusSrcColorFactor|SrcAlphaFactor|OneMinusSrcAlphaFactor|DstAlphaFactor|OneMinusDstAlphaFactor|DstColorFactor|OneMinusDstColorFactor|SrcAlphaSaturateFactor|ConstantColorFactor|OneMinusConstantColorFactor|ConstantAlphaFactor|OneMinusConstantAlphaFactor)}
     * @default null
     */
    blendSrcAlpha:
        | (
            | ZeroFactor
            | OneFactor
            | SrcColorFactor
            | OneMinusSrcColorFactor
            | number
            | number
            | DstAlphaFactor
            | OneMinusDstAlphaFactor
            | DstColorFactor
            | OneMinusDstColorFactor
            | SrcAlphaSaturateFactor
            | ConstantColorFactor
            | OneMinusConstantColorFactor
            | ConstantAlphaFactor
            | OneMinusConstantAlphaFactor
        )
        | null;
    /**
     * Defines the blending destination alpha factor.
     *
     * @type {?(ZeroFactor|OneFactor|SrcColorFactor|OneMinusSrcColorFactor|SrcAlphaFactor|OneMinusSrcAlphaFactor|DstAlphaFactor|OneMinusDstAlphaFactor|DstColorFactor|OneMinusDstColorFactor|SrcAlphaSaturateFactor|ConstantColorFactor|OneMinusConstantColorFactor|ConstantAlphaFactor|OneMinusConstantAlphaFactor)}
     * @default null
     */
    blendDstAlpha:
        | (
            | ZeroFactor
            | OneFactor
            | SrcColorFactor
            | OneMinusSrcColorFactor
            | number
            | number
            | DstAlphaFactor
            | OneMinusDstAlphaFactor
            | DstColorFactor
            | OneMinusDstColorFactor
            | SrcAlphaSaturateFactor
            | ConstantColorFactor
            | OneMinusConstantColorFactor
            | ConstantAlphaFactor
            | OneMinusConstantAlphaFactor
        )
        | null;
    /**
     * Defines the blending equation of the alpha channel.
     *
     * @type {?(AddEquation|SubtractEquation|ReverseSubtractEquation|MinEquation|MaxEquation)}
     * @default null
     */
    blendEquationAlpha: (number | SubtractEquation | ReverseSubtractEquation | MinEquation | MaxEquation) | null;
    /**
     * Represents the RGB values of the constant blend color.
     *
     * This property has only an effect when using custom blending with `ConstantColor` or `OneMinusConstantColor`.
     *
     * @type {Color}
     * @default (0,0,0)
     */
    blendColor: Color;
    /**
     * Represents the alpha value of the constant blend color.
     *
     * This property has only an effect when using custom blending with `ConstantAlpha` or `OneMinusConstantAlpha`.
     *
     * @type {number}
     * @default 0
     */
    blendAlpha: number;
    /**
     * Defines the depth function.
     *
     * @type {(NeverDepth|AlwaysDepth|LessDepth|LessEqualDepth|EqualDepth|GreaterEqualDepth|GreaterDepth|NotEqualDepth)}
     * @default LessEqualDepth
     */
    depthFunc:
        | NeverDepth
        | AlwaysDepth
        | LessDepth
        | number
        | EqualDepth
        | GreaterEqualDepth
        | GreaterDepth
        | NotEqualDepth;
    /**
     * Whether to have depth test enabled when rendering this material.
     * With `WebGLRenderer`, disabling the depth test also implicitly disables the depth write.
     * With the WebGPU backend of `WebGPURenderer`, depth is still written unless
     * {@link Material#depthWrite} is set to `false`.
     *
     * @type {boolean}
     * @default true
     */
    depthTest: boolean;
    /**
     * Whether rendering this material has any effect on the depth buffer.
     *
     * When drawing 2D overlays it can be useful to disable the depth writing in
     * order to layer several things together without creating z-index artifacts.
     *
     * @type {boolean}
     * @default true
     */
    depthWrite: boolean;
    /**
     * The bit mask to use when writing to the stencil buffer.
     *
     * @type {number}
     * @default 0xff
     */
    stencilWriteMask: number;
    /**
     * The stencil comparison function to use.
     *
     * @type {NeverStencilFunc|LessStencilFunc|EqualStencilFunc|LessEqualStencilFunc|GreaterStencilFunc|NotEqualStencilFunc|GreaterEqualStencilFunc|AlwaysStencilFunc}
     * @default AlwaysStencilFunc
     */
    stencilFunc:
        | NeverStencilFunc
        | LessStencilFunc
        | EqualStencilFunc
        | LessEqualStencilFunc
        | GreaterStencilFunc
        | NotEqualStencilFunc
        | GreaterEqualStencilFunc
        | number;
    /**
     * The value to use when performing stencil comparisons or stencil operations.
     *
     * @type {number}
     * @default 0
     */
    stencilRef: number;
    /**
     * The bit mask to use when comparing against the stencil buffer.
     *
     * @type {number}
     * @default 0xff
     */
    stencilFuncMask: number;
    /**
     * Which stencil operation to perform when the comparison function returns `false`.
     *
     * @type {ZeroStencilOp|KeepStencilOp|ReplaceStencilOp|IncrementStencilOp|DecrementStencilOp|IncrementWrapStencilOp|DecrementWrapStencilOp|InvertStencilOp}
     * @default KeepStencilOp
     */
    stencilFail:
        | ZeroStencilOp
        | number
        | ReplaceStencilOp
        | IncrementStencilOp
        | DecrementStencilOp
        | IncrementWrapStencilOp
        | DecrementWrapStencilOp
        | InvertStencilOp;
    /**
     * Which stencil operation to perform when the comparison function returns
     * `true` but the depth test fails.
     *
     * @type {ZeroStencilOp|KeepStencilOp|ReplaceStencilOp|IncrementStencilOp|DecrementStencilOp|IncrementWrapStencilOp|DecrementWrapStencilOp|InvertStencilOp}
     * @default KeepStencilOp
     */
    stencilZFail:
        | ZeroStencilOp
        | number
        | ReplaceStencilOp
        | IncrementStencilOp
        | DecrementStencilOp
        | IncrementWrapStencilOp
        | DecrementWrapStencilOp
        | InvertStencilOp;
    /**
     * Which stencil operation to perform when the comparison function returns
     * `true` and the depth test passes.
     *
     * @type {ZeroStencilOp|KeepStencilOp|ReplaceStencilOp|IncrementStencilOp|DecrementStencilOp|IncrementWrapStencilOp|DecrementWrapStencilOp|InvertStencilOp}
     * @default KeepStencilOp
     */
    stencilZPass:
        | ZeroStencilOp
        | number
        | ReplaceStencilOp
        | IncrementStencilOp
        | DecrementStencilOp
        | IncrementWrapStencilOp
        | DecrementWrapStencilOp
        | InvertStencilOp;
    /**
     * Whether stencil operations are performed against the stencil buffer. In
     * order to perform writes or comparisons against the stencil buffer this
     * value must be `true`.
     *
     * @type {boolean}
     * @default false
     */
    stencilWrite: boolean;
    /**
     * User-defined clipping planes specified as THREE.Plane objects in world
     * space. These planes apply to the objects this material is attached to.
     * Points in space whose signed distance to the plane is negative are clipped
     * (not rendered). This requires {@link WebGLRenderer#localClippingEnabled} to
     * be `true`.
     *
     * Only supported with `WebGLRenderer`. With `WebGPURenderer`, use {@link ClippingGroup}.
     *
     * @type {?Array<Plane>}
     * @default null
     */
    clippingPlanes: Array<Plane> | null;
    /**
     * Changes the behavior of clipping planes so that only their intersection is
     * clipped, rather than their union. Only supported with `WebGLRenderer`.
     *
     * @type {boolean}
     * @default false
     */
    clipIntersection: boolean;
    /**
     * Defines whether to clip shadows according to the clipping planes specified
     * on this material. Only supported with `WebGLRenderer`.
     *
     * @type {boolean}
     * @default false
     */
    clipShadows: boolean;
    /**
     * Defines which side of faces cast shadows. If `null`, the side casting shadows
     * is determined as follows:
     *
     * - When {@link Material#side} is set to `FrontSide`, the back side cast shadows.
     * - When {@link Material#side} is set to `BackSide`, the front side cast shadows.
     * - When {@link Material#side} is set to `DoubleSide`, both sides cast shadows.
     *
     * With `VSMShadowMap`, the side casting shadows matches {@link Material#side} instead.
     *
     * @type {?(FrontSide|BackSide|DoubleSide)}
     * @default null
     */
    shadowSide: (number | BackSide | DoubleSide) | null;
    /**
     * Whether to render the material's color.
     *
     * This can be used in conjunction with {@link Object3D#renderOrder} to create invisible
     * objects that occlude other objects.
     *
     * @type {boolean}
     * @default true
     */
    colorWrite: boolean;
    /**
     * Override the renderer's default precision for this material.
     *
     * @type {?('highp'|'mediump'|'lowp')}
     * @default null
     */
    precision: ("highp" | "mediump" | "lowp") | null;
    /**
     * Whether to use polygon offset or not. When enabled, each fragment's depth value will
     * be offset after it is interpolated from the depth values of the appropriate vertices.
     * The offset is added before the depth test is performed and before the value is written
     * into the depth buffer.
     *
     * Can be useful for rendering hidden-line images, for applying decals to surfaces, and for
     * rendering solids with highlighted edges.
     *
     * @type {boolean}
     * @default false
     */
    polygonOffset: boolean;
    /**
     * Specifies a scale factor that is used to create a variable depth offset for each polygon.
     *
     * @type {number}
     * @default 0
     */
    polygonOffsetFactor: number;
    /**
     * Is multiplied by an implementation-specific value to create a constant depth offset.
     *
     * @type {number}
     * @default 0
     */
    polygonOffsetUnits: number;
    /**
     * Whether to apply dithering to the color to remove the appearance of banding.
     *
     * @type {boolean}
     * @default false
     */
    dithering: boolean;
    /**
     * Whether alpha to coverage should be enabled or not. Can only be used with MSAA-enabled contexts
     * (meaning when the renderer was created with *antialias* parameter set to `true`). Enabling this
     * will smooth aliasing on clip plane edges and alphaTest-clipped edges.
     *
     * @type {boolean}
     * @default false
     */
    alphaToCoverage: boolean;
    /**
     * Whether to premultiply the alpha (transparency) value.
     *
     * @type {boolean}
     * @default false
     */
    premultipliedAlpha: boolean;
    /**
     * Whether double-sided, transparent objects should be rendered with a single pass or not.
     *
     * The engine renders double-sided, transparent objects with two draw calls (back faces first,
     * then front faces) to mitigate transparency artifacts. There are scenarios however where this
     * approach produces no quality gains but still doubles draw calls e.g. when rendering flat
     * vegetation like grass sprites. In these cases, set the `forceSinglePass` flag to `true` to
     * disable the two pass rendering to avoid performance issues.
     *
     * @type {boolean}
     * @default false
     */
    forceSinglePass: boolean;
    /**
     * Whether it's possible to override the material with {@link Scene#overrideMaterial} or not.
     *
     * @type {boolean}
     * @default true
     */
    allowOverride: boolean;
    /**
     * Defines whether 3D objects using this material are visible.
     *
     * @type {boolean}
     * @default true
     */
    visible: boolean;
    /**
     * Defines whether this material is tone mapped according to the renderer's tone mapping setting.
     *
     * It is ignored when rendering to a render target or using post processing or when using
     * `WebGPURenderer`. In all these cases, all materials are honored by tone mapping.
     *
     * @type {boolean}
     * @default true
     */
    toneMapped: boolean;
    /**
     * An object that can be used to store custom data about the Material. It
     * should not hold references to functions as these will not be cloned.
     *
     * @type {Object}
     */
    userData: Object;
    /**
     * This starts at `0` and counts how many times {@link Material#needsUpdate} is set to `true`.
     *
     * @type {number}
     * @readonly
     * @default 0
     */
    readonly version: number;
    _alphaTest: number;
    set alphaTest(value: number);
    /**
     * Sets the alpha value to be used when running an alpha test. The material
     * will not be rendered if the opacity is lower than this value.
     *
     * @type {number}
     * @default 0
     */
    get alphaTest(): number;
    /**
     * An optional callback that is executed immediately before the material is used to render a 3D object.
     *
     * This method can only be used when rendering with {@link WebGLRenderer}.
     *
     * @param {WebGLRenderer} renderer - The renderer.
     * @param {Scene} scene - The scene.
     * @param {Camera} camera - The camera that is used to render the scene.
     * @param {BufferGeometry} geometry - The 3D object's geometry.
     * @param {Object3D} object - The 3D object.
     * @param {Object} group - The geometry group data.
     */
    onBeforeRender(): void;
    /**
     * An optional callback that is executed immediately before the shader
     * program is compiled. This function is called with the shader source code
     * as a parameter. Useful for the modification of built-in materials.
     *
     * This method can only be used when rendering with {@link WebGLRenderer}. The
     * recommended approach when customizing materials is to use `WebGPURenderer` with the new
     * Node Material system and [TSL](https://github.com/mrdoob/three.js/wiki/Three.js-Shading-Language).
     *
     * @param {{vertexShader:string,fragmentShader:string,uniforms:Object}} shaderobject - The object holds the uniforms and the vertex and fragment shader source.
     * @param {WebGLRenderer} renderer - A reference to the renderer.
     */
    onBeforeCompile(): void;
    /**
     * In case {@link Material#onBeforeCompile} is used, this callback can be used to identify
     * values of settings used in `onBeforeCompile()`, so three.js can reuse a cached
     * shader or recompile the shader for this material as needed.
     *
     * This method can only be used when rendering with {@link WebGLRenderer}.
     *
     * @return {string} The custom program cache key.
     */
    customProgramCacheKey(): string;
    /**
     * This method can be used to set default values from parameter objects.
     * It is a generic implementation so it can be used with different types
     * of materials.
     *
     * @param {Object} [values] - The material values to set.
     */
    setValues(values?: Object): void;
    /**
     * Serializes the material into JSON.
     *
     * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
     * @return {Object} A JSON object representing the serialized material.
     * @see {@link ObjectLoader#parse}
     */
    toJSON(meta: (Object | string) | null): Object;
    /**
     * Deserializes the material from the given JSON.
     *
     * @param {Object} json - The JSON holding the serialized material.
     * @param {Object<string,Texture>} textures - A dictionary holding textures referenced by the material.
     * @return {Material} A reference to this material.
     */
    fromJSON(json: Object, textures: {
        [x: string]: Texture;
    }): Material;
    /**
     * Returns a new material with copied values from this instance.
     *
     * @return {Material} A clone of this instance.
     */
    clone(): Material;
    /**
     * Copies the values of the given material to this instance.
     *
     * @param {Material} source - The material to copy.
     * @return {Material} A reference to this instance.
     */
    copy(source: Material): Material;
    /**
     * Frees the GPU-related resources allocated by this instance. Call this
     * method whenever this instance is no longer used in your app.
     *
     * @fires Material#dispose
     */
    dispose(): void;
    /**
     * Setting this property to `true` indicates the engine the material
     * needs to be recompiled.
     *
     * @type {boolean}
     * @default false
     * @param {boolean} value
     */
    set needsUpdate(value: boolean);
}
import { EventDispatcher } from "../core/EventDispatcher.js";
import { Color } from "../math/Color.js";
import { Plane } from "../math/Plane.js";
