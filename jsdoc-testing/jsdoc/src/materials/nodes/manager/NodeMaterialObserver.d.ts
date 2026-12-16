export default NodeMaterialObserver;
/**
 * This class is used by {@link WebGPURenderer} as management component.
 * It's primary purpose is to determine whether render objects require a
 * refresh right before they are going to be rendered or not.
 */
declare class NodeMaterialObserver {
    /**
     * Constructs a new node material observer.
     *
     * @param {NodeBuilder} builder - The node builder.
     */
    constructor(builder: NodeBuilder);
    /**
     * A node material can be used by more than one render object so the
     * monitor must maintain a list of render objects.
     *
     * @type {WeakMap<RenderObject,Object>}
     */
    renderObjects: WeakMap<RenderObject, Object>;
    /**
     * Whether the builder's context uses node objects or not.
     *
     * @type {boolean}
     */
    hasNode: boolean;
    /**
     * Whether the node builder's 3D object is animated or not.
     *
     * @type {boolean}
     */
    hasAnimation: boolean;
    /**
     * A list of all possible material uniforms
     *
     * @type {Array<string>}
     */
    refreshUniforms: Array<string>;
    /**
     * Holds the current render ID from the node frame.
     *
     * @type {number}
     * @default 0
     */
    renderId: number;
    /**
     * Returns `true` if the given render object is verified for the first time of this observer.
     *
     * @param {RenderObject} renderObject - The render object.
     * @return {boolean} Whether the given render object is verified for the first time of this observer.
     */
    firstInitialization(renderObject: RenderObject): boolean;
    /**
     * Returns `true` if the given 3D object uses instance buffers with dynamic draw usage.
     * Such buffers must be uploaded once per render so the render object requires a full refresh.
     *
     * @param {Object3D} object - The 3D object.
     * @return {boolean} Whether the given 3D object uses instance buffers with dynamic draw usage or not.
     */
    hasDynamicInstancing(object: Object3D): boolean;
    /**
     * Returns `true` if the current rendering produces motion vectors.
     *
     * @param {Renderer} renderer - The renderer.
     * @return {boolean} Whether the current rendering produces motion vectors or not.
     */
    needsVelocity(renderer: Renderer): boolean;
    /**
     * Returns monitoring data for the given render object.
     *
     * @param {RenderObject} renderObject - The render object.
     * @return {Object} The monitoring data.
     */
    getRenderObjectData(renderObject: RenderObject): Object;
    /**
     * Returns the current output target of the given renderer. That is the active
     * render target or, if none is set, the output render target or the canvas target.
     *
     * @param {Renderer} renderer - The renderer.
     * @return {RenderTarget|CanvasTarget} The output target.
     */
    getOutputTarget(renderer: Renderer): RenderTarget | CanvasTarget;
    /**
     * Returns an output target data structure holding the size of the given output
     * target for monitoring. Its version is incremented whenever a size change is observed.
     *
     * @param {RenderTarget|CanvasTarget} outputTarget - The output target.
     * @param {RenderContext} renderContext - The render context.
     * @return {Object} An object for monitoring the output target size.
     */
    getOutputTargetData(outputTarget: RenderTarget | CanvasTarget, renderContext: RenderContext): Object;
    /**
     * Returns an attribute data structure holding the attributes versions for
     * monitoring.
     *
     * @param {Object} attributes - The geometry attributes.
     * @return {Object} An object for monitoring the versions of attributes.
     */
    getAttributesData(attributes: Object): Object;
    /**
     * Returns `true` if the node builder's context (e.g. material) uses node properties.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @return {boolean} Whether the node builder's context uses node properties or not.
     */
    containsNode(builder: NodeBuilder): boolean;
    /**
     * Returns a geometry data structure holding the geometry property values for
     * monitoring.
     *
     * @param {BufferGeometry} geometry - The geometry.
     * @return {Object} An object for monitoring geometry properties.
     */
    getGeometryData(geometry: BufferGeometry): Object;
    /**
     * Returns a texture data structure holding the texture state for
     * monitoring.
     *
     * @param {Texture} texture - The texture.
     * @return {Object} An object for monitoring the texture.
     */
    getTextureData(texture: Texture): Object;
    /**
     * Returns a data structure holding the uv transformation of the given
     * texture for monitoring.
     *
     * @param {Texture} texture - The texture.
     * @return {Object} An object for monitoring the uv transformation.
     */
    getTextureTransformData(texture: Texture): Object;
    /**
     * Returns `true` if the uv transformation of the given texture has not changed.
     *
     * @param {Object} transformData - The monitored uv transformation.
     * @param {Texture} texture - The texture.
     * @return {boolean} Whether the uv transformation has not changed or not.
     */
    equalsTextureTransform(transformData: Object, texture: Texture): boolean;
    /**
     * Returns a material data structure holding the material property values for
     * monitoring. The monitored property names and their values are kept in two
     * parallel arrays so the per-render check can walk them by index.
     *
     * @param {Material} material - The material.
     * @return {Object} An object for monitoring material properties.
     */
    getMaterialData(material: Material): Object;
    /**
     * Returns the monitored copy of a material property value: `null` for unset
     * properties, a texture data structure for textures, a clone for objects
     * like colors or vectors and the value itself otherwise.
     *
     * @param {any} value - The material property value.
     * @return {any} The monitored value.
     */
    getPropertyData(value: any): any;
    /**
     * Returns a data structure holding the state of a texture assigned to a material
     * property for monitoring.
     *
     * @param {Texture} texture - The texture.
     * @param {number} version - The texture version to record.
     * @return {Object} An object for monitoring the texture property.
     */
    getTexturePropertyData(texture: Texture, version: number): Object;
    /**
     * Compares the monitored material properties with the current values of the
     * given material and updates the monitored values. Most properties hold
     * primitives or `null` and don't change between renders, so a strict equality
     * check comes first.
     *
     * @param {Material} material - The material.
     * @param {Object} materialData - The monitored material data.
     * @return {boolean} Whether the given material is equal to its monitored data or not.
     */
    equalsMaterialData(material: Material, materialData: Object): boolean;
    /**
     * Returns `true` if the given render object has not changed its state.
     *
     * @param {RenderObject} renderObject - The render object.
     * @param {Array<Object>} lightsData - The lights data of the current material lights.
     * @param {number} renderId - The current render ID.
     * @return {boolean} Whether the given render object is equal to its cached state or not.
     */
    equals(renderObject: RenderObject, lightsData: Array<Object>, renderId: number): boolean;
    /**
     * Returns the lights data for the given material lights.
     *
     * @param {Array<Light>} materialLights - The material lights.
     * @param {Array<Object>} lights - The target array that receives the lights data.
     * @return {Array<Object>} The lights data for the given material lights.
     */
    getLightsData(materialLights: Array<Light>, lights: Array<Object>): Array<Object>;
    /**
     * Returns the lights for the given lights node and render ID.
     *
     * @param {LightsNode} lightsNode - The lights node.
     * @param {number} renderId - The render ID.
     * @return {Array<Object>} The lights for the given lights node and render ID.
     */
    getLights(lightsNode: LightsNode, renderId: number): Array<Object>;
    /**
     * Returns `true` if a vertex buffer or the index of the given render object
     * has been disposed since the last check.
     *
     * @param {RenderObject} renderObject - The render object.
     * @param {Object} renderObjectData - The cached render object data.
     * @return {boolean} Whether attributes of the render object have been disposed or not.
     */
    hasDisposedAttributes(renderObject: RenderObject, renderObjectData: Object): boolean;
    /**
     * Checks if the given render object requires a refresh.
     *
     * @param {RenderObject} renderObject - The render object.
     * @param {NodeFrame} nodeFrame - The current node frame.
     * @return {number} The refresh type, see {@link RenderObjectRefreshType}.
     */
    needsRefresh(renderObject: RenderObject, nodeFrame: NodeFrame): number;
}
