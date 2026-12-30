export default ParallaxBarrierPassNode;
export function parallaxBarrierPass(scene: Scene, camera: Camera): ParallaxBarrierPassNode;
/**
 * A render pass node that creates a parallax barrier effect.
 *
 * @augments StereoCompositePassNode
 * @three_import import { parallaxBarrierPass } from 'three/addons/tsl/display/ParallaxBarrierPassNode.js';
 */
declare class ParallaxBarrierPassNode extends StereoCompositePassNode {
    /**
     * This flag can be used for type testing.
     *
     * @type {boolean}
     * @readonly
     * @default true
     */
    readonly isParallaxBarrierPassNode: boolean;
    /**
     * Sets up the internal materials of the pass.
     *
     * @param {NodeBuilder} builder - The current node builder.
     */
    setupPipeline(builder: NodeBuilder): void;
}
import StereoCompositePassNode from './StereoCompositePassNode.js';
