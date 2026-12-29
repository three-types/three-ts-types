export default AtomicFunctionNode;
export function atomicFunc(method: string, pointerNode: Node, valueNode: Node<uint | int>, compareNode?: Node<uint | int> | null): AtomicFunctionNode;
export function atomicLoad(pointerNode: Node): AtomicFunctionNode;
export function atomicStore(pointerNode: Node, valueNode: Node<uint | int>): AtomicFunctionNode;
export function atomicAdd(pointerNode: Node, valueNode: Node<uint | int>): AtomicFunctionNode;
export function atomicSub(pointerNode: Node, valueNode: Node<uint | int>): AtomicFunctionNode;
export function atomicMax(pointerNode: Node, valueNode: Node<uint | int>): AtomicFunctionNode;
export function atomicMin(pointerNode: Node, valueNode: Node<uint | int>): AtomicFunctionNode;
export function atomicAnd(pointerNode: Node, valueNode: Node<uint | int>): AtomicFunctionNode;
export function atomicOr(pointerNode: Node, valueNode: Node<uint | int>): AtomicFunctionNode;
export function atomicXor(pointerNode: Node, valueNode: Node<uint | int>): AtomicFunctionNode;
export function atomicExchange(pointerNode: Node, valueNode: Node<uint | int>): AtomicFunctionNode;
export function atomicCompareExchangeWeak(pointerNode: Node, compareNode: Node<uint | int>, valueNode: Node<uint | int>): AtomicFunctionNode;
/**
 * `AtomicFunctionNode` represents any function that can operate on atomic variable types
 * within a shader. In an atomic function, any modification to an atomic variable will
 * occur as an indivisible step with a defined order relative to other modifications.
 * Accordingly, even if multiple atomic functions are modifying an atomic variable at once
 * atomic operations will not interfere with each other.
 *
 * This node can only be used with a WebGPU backend.
 *
 * @augments Node
 */
declare class AtomicFunctionNode extends Node {
    static get ATOMIC_LOAD(): string;
    static get ATOMIC_STORE(): string;
    static get ATOMIC_ADD(): string;
    static get ATOMIC_SUB(): string;
    static get ATOMIC_MAX(): string;
    static get ATOMIC_MIN(): string;
    static get ATOMIC_AND(): string;
    static get ATOMIC_OR(): string;
    static get ATOMIC_XOR(): string;
    static get ATOMIC_EXCHANGE(): string;
    static get ATOMIC_COMPARE_EXCHANGE_WEAK(): string;
    /**
     * Constructs a new atomic function node.
     *
     * @param {string} method - The signature of the atomic function to construct.
     * @param {Node} pointerNode - An atomic variable or element of an atomic buffer.
     * @param {Node<uint|int>} valueNode - The value that mutates the atomic variable.
     * @param {?Node<uint|int>} [compareNode=null] - The value the atomic variable is compared with.
     */
    constructor(method: string, pointerNode: Node, valueNode: Node<uint | int>, compareNode?: Node<uint | int> | null);
    /**
     * The signature of the atomic function to construct.
     *
     * @type {string}
     */
    method: string;
    /**
     * An atomic variable or element of an atomic buffer.
     *
     * @type {Node}
     */
    pointerNode: Node;
    /**
     * A value that modifies the atomic variable.
     *
     * @type {Node}
     */
    valueNode: Node;
    /**
     * The value the atomic variable is compared with.
     *
     * @type {?Node}
     * @default null
     */
    compareNode: Node | null;
    /**
     * Overwrites the default implementation to return the type of
     * the pointer node.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @return {string} The input type.
     */
    getInputType(builder: NodeBuilder): string;
    /**
     * Overwritten since the node type is inferred from the input type.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @return {string} The node type.
     */
    generateNodeType(builder: NodeBuilder): string;
    /**
     * Overwritten since a compare-exchange returns a struct.
     *
     * @param {NodeBuilder} builder - The current node builder.
     * @param {string} name - The name of the member.
     * @return {string} The type of the member.
     */
    getMemberType(builder: NodeBuilder, name: string): string;
    /**
     * Overwritten since WGSL names the `oldValue` member of a compare-exchange `old_value`.
     *
     * @param {string} name - The name of the member.
     * @return {MemberNode} The member node.
     */
    get(name: string): MemberNode;
    generate(builder: any): any;
}
import Node from '../core/Node.js';
