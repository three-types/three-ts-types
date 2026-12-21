export default LightingModel;
/**
 * Abstract class for implementing lighting models. The module defines
 * multiple methods that concrete lighting models can implement. These
 * methods are executed at different points during the light evaluation
 * process.
 */
declare class LightingModel {
    /**
     * Whether the lighting model is required for the given lights. By default,
     * it is skipped if there are no lights.
     *
     * @param {LightsNode} lightsNode - The lights node.
     * @return {boolean} Whether the lighting model is required or not.
     */
    isRequired(lightsNode: LightsNode): boolean;
    /**
     * This method is intended for setting up lighting model and context data
     * which are later used in the evaluation process.
     *
     * @abstract
     * @param {NodeBuilder} builder - The current node builder.
     */
    start(builder: NodeBuilder): void;
    /**
     * This method is intended for executing final tasks like final updates
     * to the outgoing light.
     *
     * @abstract
     * @param {NodeBuilder} builder - The current node builder.
     */
    finish(): void;
    /**
     * This method is intended for implementing the direct light term and
     * executed during the build process of directional, point and spot light nodes.
     *
     * @abstract
     * @param {Object} lightData - The light data.
     * @param {NodeBuilder} builder - The current node builder.
     */
    direct(): void;
    /**
     * This method is intended for implementing the direct light term for
     * rect area light nodes.
     *
     * @abstract
     * @param {Object} lightData - The light data.
     * @param {NodeBuilder} builder - The current node builder.
     */
    directRectArea(): void;
    /**
     * This method is intended for implementing the indirect light term.
     *
     * @abstract
     * @param {NodeBuilder} builder - The current node builder.
     */
    indirect(): void;
    /**
     * This method is intended for reflecting ambient and hemisphere lights as a distant
     * environment. It is called by the light nodes while they are set up.
     *
     * @abstract
     * @param {function(Node<vec3>, Node<float>):Node<vec3>} radianceAt - Returns the light's prefiltered radiance for a world space direction and roughness.
     * @param {NodeBuilder} builder - The current node builder.
     */
    indirectRadiance(): void;
    /**
     * This method is intended for implementing the ambient occlusion term.
     * Unlike other methods, this method must be called manually by the lighting
     * model in its indirect term.
     *
     * @abstract
     * @param {NodeBuilder} builder - The current node builder.
     */
    ambientOcclusion(): void;
}
