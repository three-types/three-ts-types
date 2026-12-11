export default VelocityNode;
/**
 * TSL object that represents the velocity of a render pass. The value is the difference
 * between the current and previous position in NDC space (`xy`, Y up), not a uv offset.
 *
 * @tsl
 * @type {VelocityNode}
 */
export const velocity: VelocityNode;
/**
 * TSL object that represents the change of the view-space depth since the previous frame.
 * It depends on the uniforms of {@link velocity}, so it must be used together with it in the same material.
 *
 * @tsl
 * @type {Node<float>}
 */
export const velocityViewZ: Node<float>;
/**
 * A node for representing motion or velocity vectors. Foundation
 * for advanced post processing effects like motion blur or TRAA.
 *
 * The node keeps track of the model, view and projection matrices
 * of the previous frame and uses them to compute offsets in NDC space.
 * These offsets represent the final velocity.
 *
 * @augments Node
 */
declare class VelocityNode extends Node {
    /**
     * Constructs a new velocity node.
     */
    constructor();
    /**
     * An optional projection matrix that overrides the camera's projection matrix.
     *
     * @type {?Matrix4}
     * @default null
     */
    projectionMatrix: Matrix4 | null;
    /**
     * Uniform node representing the previous model matrix in world space.
     *
     * @type {UniformNode<mat4>}
     * @default null
     */
    previousModelWorldMatrix: UniformNode<mat4>;
    /**
     * The projection matrix of the current frame.
     *
     * @type {UniformNode<mat4>}
     */
    currentProjectionMatrix: UniformNode<mat4>;
    /**
     * Uniform node representing the previous projection matrix.
     *
     * @type {UniformNode<mat4>}
     * @default null
     */
    previousProjectionMatrix: UniformNode<mat4>;
    /**
     * Uniform node representing the previous view matrix.
     *
     * @type {UniformNode<mat4>}
     * @default null
     */
    previousCameraViewMatrix: UniformNode<mat4>;
    /**
     * Sets the given projection matrix.
     *
     * @param {Matrix4} projectionMatrix - The projection matrix to set.
     */
    setProjectionMatrix(projectionMatrix: Matrix4): void;
    /**
     * Updates velocity specific uniforms.
     *
     * @param {NodeFrame} frame - A reference to the current node frame.
     */
    update({ frameId, camera, object }: NodeFrame): void;
    /**
     * Implements the velocity computation based on the previous and current vertex data.
     *
     * @param {NodeBuilder} builder - A reference to the current node builder.
     * @return {Node<vec2>} The motion vector.
     */
    setup(): Node<vec2>;
}
import Node from '../core/Node.js';
import { Matrix4 } from '../../math/Matrix4.js';
