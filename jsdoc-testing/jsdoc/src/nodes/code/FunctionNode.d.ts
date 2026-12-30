export default FunctionNode;
export function glslFn(code: any, includes: any): any;
export function wgslFn(code: any, includes: any): any;
/**
 * This class represents a native shader function. It can be used to implement
 * certain aspects of a node material with native shader code. There are two predefined
 * TSL functions for easier usage.
 *
 * - `wgslFn`: Creates a WGSL function node.
 * - `glslFn`: Creates a GLSL function node.
 *
 * A basic example with one include looks like so:
 *
 * ```js
 * const desaturateWGSLFn = wgslFn( `
 *	fn desaturate( color:vec3<f32> ) -> vec3<f32> {
 *		let lum = vec3<f32>( 0.299, 0.587, 0.114 );
 *		return vec3<f32>( dot( lum, color ) );
 *	}`
 *);
 * const someWGSLFn = wgslFn( `
 *	fn someFn( color:vec3<f32> ) -> vec3<f32> {
 * 		return desaturate( color );
 * 	}
 * `, [ desaturateWGSLFn ] );
 * material.colorNode = someWGSLFn( { color: texture( map ) } );
 *```
 * @augments CodeNode
 */
declare class FunctionNode extends CodeNode {
    /**
     * Constructs a new function node.
     *
     * @param {string} [code=''] - The native code.
     * @param {Array<Node>} [includes=[]] - An array of includes.
     * @param {('js'|'wgsl'|'glsl')} [language=''] - The used language.
     */
    constructor(code?: string, includes?: Array<Node>, language?: ("js" | "wgsl" | "glsl"));
    /**
     * Whether the function is pure, see {@link FunctionNode#isPure}. It is `null` if the code of
     * the function is not analyzed.
     *
     * @private
     * @type {?boolean}
     * @default null
     */
    private _pure;
    /**
     * Whether the function only computes its return value, so its calls are dead code if their values are not read.
     * The node builder analyzes the code of a TSL function with layout when it generates it, see {@link NodeBuilder#buildFunctionNode},
     * the code of a native function is not analyzed, so it can have side effects.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @return {boolean} Whether the function is pure.
     */
    isPure(): boolean;
    /**
     * Returns the type of this function node.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @return {string} The type.
     */
    generateNodeType(builder: NodeBuilder): string;
    /**
     * Returns the type of a member of this function node.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @param {string} name - The name of the member.
     * @return {string} The type of the member.
     */
    getMemberType(builder: NodeBuilder, name: string): string;
    /**
     * Returns the inputs of this function node.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @return {Array<NodeFunctionInput>} The inputs.
     */
    getInputs(builder: NodeBuilder): Array<NodeFunctionInput>;
    /**
     * Returns the node function for this function node.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @return {NodeFunction} The node function.
     */
    getNodeFunction(builder: NodeBuilder): NodeFunction;
}
import CodeNode from './CodeNode.js';
