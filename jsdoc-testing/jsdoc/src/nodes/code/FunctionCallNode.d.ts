export default FunctionCallNode;
export function call(func: any, ...params: any[]): FunctionCallNode;
/**
 * This module represents the call of a {@link FunctionNode}. Developers are usually not confronted
 * with this module since they use the predefined TSL syntax `wgslFn` and `glslFn` which encapsulate
 * this logic.
 *
 * @augments Node
 */
declare class FunctionCallNode extends Node {
    /**
     * Constructs a new function call node.
     *
     * @param {?FunctionNode} functionNode - The function node.
     * @param {Object<string, Node>} [parameters={}] - The parameters for the function call.
     */
    constructor(functionNode?: FunctionNode | null, parameters?: {
        [x: string]: Node;
    });
    /**
     * The function node.
     *
     * @type {?FunctionNode}
     * @default null
     */
    functionNode: FunctionNode | null;
    /**
     * The parameters of the function call.
     *
     * @type {Object<string, Node>}
     * @default {}
     */
    parameters: {
        [x: string]: Node;
    };
    /**
     * This flag can be used for type testing.
     *
     * @type {boolean}
     * @readonly
     * @default true
     */
    readonly isFunctionCallNode: boolean;
    /**
     * Whether this call has been set up in the current build.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @return {boolean} Whether this call has been set up.
     */
    isSetup(builder: NodeBuilder): boolean;
    /**
     * Whether the called function is pure, see {@link FunctionNode#isPure}.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @return {boolean} Whether the called function is pure.
     */
    isPure(builder: NodeBuilder): boolean;
    setup(builder: any): Node | null;
    /**
     * Sets the parameters of the function call node.
     *
     * @param {Object<string, Node>} parameters - The parameters to set.
     * @return {FunctionCallNode} A reference to this node.
     */
    setParameters(parameters: {
        [x: string]: Node;
    }): FunctionCallNode;
    /**
     * Returns the parameters of the function call node.
     *
     * @return {Object<string, Node>} The parameters of this node.
     */
    getParameters(): {
        [x: string]: Node;
    };
    /**
     * Returns the type of this function call node.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @returns {string} The type of this node.
     */
    generateNodeType(builder: NodeBuilder): string;
    /**
     * Returns the function node of this function call node.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @param {string} [name] - The name of the member.
     * @returns {string} The type of the member.
     */
    getMemberType(builder: NodeBuilder, name?: string): string;
    generate(builder: any, output: any): any;
}
import Node from '../core/Node.js';
