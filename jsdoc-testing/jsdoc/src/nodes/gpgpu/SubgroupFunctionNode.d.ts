export default SubgroupFunctionNode;
/**
 * A reduction that adds e among all active invocations and returns that result.
 *
 * @tsl
 * @method
 * @param {Node | number} e - The value provided to the reduction by the current invocation.
 * @return {Node} The accumulated result of the reduction operation.
 */
export const subgroupAdd: any;
/**
 * An exclusive scan that returns the sum of e for all active invocations with subgroup_invocation_id less than this invocation.
 *
 * @tsl
 * @method
 * @param {Node | number} e - The value provided to the exclusive scan by the current invocation.
 * @return {Node} The accumulated result of the exclusive scan operation.
 */
export const subgroupExclusiveAdd: any;
/**
 * An inclusive scan returning the sum of e for all active invocations with subgroup_invocation_id less than or equal to this invocation.
 *
 * @tsl
 * @method
 * @param {Node | number} e - The value provided to the inclusive scan by the current invocation.
 * @return {Node} The accumulated result of the inclusive scan operation.
 */
export const subgroupInclusiveAdd: any;
/**
 * Returns true if e is true for all active invocations in the subgroup.
 *
 * @tsl
 * @method
 * @param {Node<bool>} e - The predicate provided by the current invocation.
 * @return {Node<bool>} The result of the computation.
 */
export const subgroupAll: any;
/**
 * A reduction that performs a bitwise and of e among all active invocations and returns that result.
 *
 * @tsl
 * @method
 * @param {Node | number} e - The value provided to the reduction by the current invocation.
 * @return {Node} The result of the reduction operation.
 */
export const subgroupAnd: any;
/**
 * Returns true if e is true for any active invocation in the subgroup
 *
 * @tsl
 * @method
 * @param {Node<bool>} e - The predicate provided by the current invocation.
 * @return {Node<bool>} The result of the computation.
 */
export const subgroupAny: any;
/**
 * Returns a set of bitfields where the bit corresponding to subgroup_invocation_id
 * is 1 if pred is true for that active invocation and 0 otherwise.
 *
 * @tsl
 * @method
 * @param {Node<bool>} pred - A boolean that sets the bit corresponding to the invocations subgroup invocation id.
 * @return {Node<uvec4>} - A bitfield corresponding to the pred value of each subgroup invocation.
 */
export const subgroupBallot: any;
/**
 * Broadcasts e from the invocation whose subgroup_invocation_id matches id, to all active invocations.
 *
 * @tsl
 * @method
 * @param {Node | number} e - The value to broadcast from subgroup invocation 'id'.
 * @param {Node<uint|int> | number} id - The subgroup invocation to broadcast from.
 * @return {Node} The broadcast value.
 */
export const subgroupBroadcast: any;
/**
 * Broadcasts e from the active invocation with the lowest subgroup_invocation_id in the subgroup to all other active invocations.
 *
 * @tsl
 * @method
 * @param {Node | number} e - The value to broadcast from the lowest subgroup invocation.
 * @return {Node} The broadcast value.
 */
export const subgroupBroadcastFirst: any;
/**
 * Returns true if this invocation has the lowest subgroup_invocation_id
 * among active invocations in the subgroup.
 *
 * @tsl
 * @method
 * @return {Node<bool>} The result of the computation.
 */
export const subgroupElect: any;
/**
 * A reduction that performs a max of e among all active invocations and returns that result.
 *
 * @tsl
 * @method
 * @param {Node | number} e - The value provided to the reduction by the current invocation.
 * @return {Node} The result of the reduction operation.
 */
export const subgroupMax: any;
/**
 * A reduction that performs a min of e among all active invocations and returns that result.
 *
 * @tsl
 * @method
 * @param {Node | number} e - The value provided to the reduction by the current invocation.
 * @return {Node} The result of the reduction operation.
 */
export const subgroupMin: any;
/**
 * A reduction that multiplies e among all active invocations and returns that result.
 *
 * @tsl
 * @method
 * @param {Node | number} e - The value provided to the reduction by the current invocation.
 * @return {Node} The accumulated result of the reduction operation.
 */
export const subgroupMul: any;
/**
 * An exclusive scan that returns the product of e for all active invocations with subgroup_invocation_id less than this invocation.
 *
 * @tsl
 * @method
 * @param {Node | number} e - The value provided to the exclusive scan by the current invocation.
 * @return {Node} The accumulated result of the exclusive scan operation.
 */
export const subgroupExclusiveMul: any;
/**
 * An inclusive scan returning the product of e for all active invocations with subgroup_invocation_id less than or equal to this invocation.
 *
 * @tsl
 * @method
 * @param {Node | number} e - The value provided to the inclusive scan by the current invocation.
 * @return {Node} The accumulated result of the inclusive scan operation.
 */
export const subgroupInclusiveMul: any;
/**
 * A reduction that performs a bitwise or of e among all active invocations and returns that result.
 *
 * @tsl
 * @method
 * @param {Node | number} e - The value provided to the reduction by the current invocation.
 * @return {Node} The result of the reduction operation.
 */
export const subgroupOr: any;
/**
 * Returns v from the active invocation whose subgroup_invocation_id matches id
 *
 * @tsl
 * @method
 * @param {Node | number} v - The value to return from subgroup invocation id.
 * @param {Node<uint|int> | number} id - The subgroup invocation which returns the value v.
 * @return {Node} The broadcast value.
 */
export const subgroupShuffle: any;
/**
 * Returns v from the active invocation whose subgroup_invocation_id matches subgroup_invocation_id + delta
 *
 * @tsl
 * @method
 * @param {Node | number} v - The value to return from subgroup invocation subgroup_invocation_id + delta.
 * @param {Node<uint> | number} delta - A value that offsets the current subgroup invocation.
 * @return {Node} The broadcast value.
 */
export const subgroupShuffleDown: any;
/**
 * Returns v from the active invocation whose subgroup_invocation_id matches subgroup_invocation_id - delta
 *
 * @tsl
 * @method
 * @param {Node | number} v - The value to return from subgroup invocation subgroup_invocation_id - delta.
 * @param {Node<uint> | number} delta - A value that offsets the current subgroup invocation.
 * @return {Node} The broadcast value.
 */
export const subgroupShuffleUp: any;
/**
 * Returns v from the active invocation whose subgroup_invocation_id matches subgroup_invocation_id ^ mask.
 *
 * @tsl
 * @method
 * @param {Node | number} v - The value to return from subgroup invocation id^mask.
 * @param {Node<uint> | number} mask - A bitmask that determines the target invocation via a XOR operation.
 * @return {Node} The broadcast value.
 */
export const subgroupShuffleXor: any;
/**
 * A reduction that performs a bitwise xor of e among all active invocations and returns that result.
 *
 * @tsl
 * @method
 * @param {Node | number} e - The value provided to the reduction by the current invocation.
 * @return {Node} The result of the reduction operation.
 */
export const subgroupXor: any;
/**
 * Broadcasts e from the quad invocation with id equal to id.
 *
 * @tsl
 * @method
 * @param {Node | number} e - The value to broadcast.
 * @param {Node<uint|int> | number} id - The quad invocation id to broadcast from.
 * @return {Node} The broadcast value.
 */
export const quadBroadcast: any;
/**
 * Swaps e between invocations in the quad diagonally.
 *
 * @tsl
 * @method
 * @param {Node | number} e - The value to swap from the current invocation.
 * @return {Node} The value received from the swap operation.
 */
export const quadSwapDiagonal: any;
/**
 * Swaps e between invocations in the quad in the X direction.
 *
 * @tsl
 * @method
 * @param {Node | number} e - The value to swap from the current invocation.
 * @return {Node} The value received from the swap operation.
 */
export const quadSwapX: any;
/**
 * Swaps e between invocations in the quad in the Y direction.
 *
 * @tsl
 * @method
 * @param {Node | number} e - The value to swap from the current invocation.
 * @return {Node} The value received from the swap operation.
 */
export const quadSwapY: any;
/**
 * This class represents a set of built in WGSL shader functions that sync
 * synchronously execute an operation across a subgroup, or 'warp', of compute
 * or fragment shader invocations within a workgroup. Typically, these functions
 * will synchronously execute an operation using data from all active invocations
 * within the subgroup, then broadcast that result to all active invocations. In
 * other graphics APIs, subgroup functions are also referred to as wave intrinsics
 * (DirectX/HLSL) or warp intrinsics (CUDA).
 *
 * @augments Node
 */
declare class SubgroupFunctionNode extends Node {
    static get SUBGROUP_ELECT(): string;
    static get SUBGROUP_BALLOT(): string;
    static get SUBGROUP_ADD(): string;
    static get SUBGROUP_INCLUSIVE_ADD(): string;
    static get SUBGROUP_EXCLUSIVE_ADD(): string;
    static get SUBGROUP_MUL(): string;
    static get SUBGROUP_INCLUSIVE_MUL(): string;
    static get SUBGROUP_EXCLUSIVE_MUL(): string;
    static get SUBGROUP_AND(): string;
    static get SUBGROUP_OR(): string;
    static get SUBGROUP_XOR(): string;
    static get SUBGROUP_MIN(): string;
    static get SUBGROUP_MAX(): string;
    static get SUBGROUP_ALL(): string;
    static get SUBGROUP_ANY(): string;
    static get SUBGROUP_BROADCAST_FIRST(): string;
    static get QUAD_SWAP_X(): string;
    static get QUAD_SWAP_Y(): string;
    static get QUAD_SWAP_DIAGONAL(): string;
    static get SUBGROUP_BROADCAST(): string;
    static get SUBGROUP_SHUFFLE(): string;
    static get SUBGROUP_SHUFFLE_XOR(): string;
    static get SUBGROUP_SHUFFLE_UP(): string;
    static get SUBGROUP_SHUFFLE_DOWN(): string;
    static get QUAD_BROADCAST(): string;
    /**
     * Constructs a new subgroup function node.
     *
     * @param {string} method - The subgroup/wave intrinsic method to construct.
     * @param {?Node} [aNode=null] - The method's first argument.
     * @param {?Node<uint|int>} [bNode=null] - The method's second argument.
     */
    constructor(method: string, aNode?: Node | null, bNode?: Node<uint | int> | null);
    /**
     * The subgroup/wave intrinsic method to construct.
     *
     * @type {string}
     */
    method: string;
    /**
     * The method's first argument.
     *
     * @type {Node}
     */
    aNode: Node;
    /**
     * The method's second argument.
     *
     * @type {Node}
     */
    bNode: Node;
    getInputType(builder: any): string | null;
    setup(builder: any): Node | null;
    generateNodeType(builder: any): string | null;
    generate(builder: any, output: any): any;
    serialize(data: any): void;
    deserialize(data: any): void;
}
import Node from '../core/Node.js';
