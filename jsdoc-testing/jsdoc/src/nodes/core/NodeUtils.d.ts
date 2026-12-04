/**
 * Returns the data type for the given the length.
 *
 * @private
 * @method
 * @param {number} length - The length.
 * @return {string} The data type.
 */
export function getTypeFromLength(length: number): string;
/**
 * Returns the typed array for the given data type.
 *
 * @private
 * @method
 * @param {string} type - The data type.
 * @return {TypedArray} The typed array.
 */
export function getTypedArrayFromType(type: string): TypedArray;
/**
 * Returns the length for the given data type.
 *
 * @private
 * @method
 * @param {string} type - The data type.
 * @return {number} The length.
 */
export function getLengthFromType(type: string): number;
/**
 * Returns the gpu memory length for the given data type in 4-byte elements.
 *
 * @private
 * @method
 * @param {string} type - The data type.
 * @return {number} The memory length in 4-byte elements.
 */
export function getMemoryLengthFromType(type: string): number;
/**
 * Returns the alignment requirement for the given data type in 4-byte elements.
 *
 * @private
 * @method
 * @param {string} type - The data type.
 * @return {number} The alignment requirement in 4-byte elements.
 */
export function getAlignmentFromType(type: string): number;
/**
 * Returns the data type for the given value.
 *
 * @private
 * @method
 * @param {any} value - The value.
 * @return {?string} The data type.
 */
export function getValueType(value: any): string | null;
/**
 * Returns the node data type for the given texture.
 *
 * @private
 * @method
 * @param {Texture} texture - The texture.
 * @return {string} The data type.
 */
export function getTextureType(texture: Texture): string;
/**
 * Returns the value/object for the given data type and parameters.
 *
 * @private
 * @method
 * @param {string} type - The given type.
 * @param {...any} params - A parameter list.
 * @return {any} The value/object.
 */
export function getValueFromType(type: string, ...params: any[]): any;
/**
 * Returns the value of the given node. If the node contains a constant node,
 * the value of the constant node is returned instead. Values that are not
 * nodes are returned as they are.
 *
 * @private
 * @method
 * @param {any} value - The value or node.
 * @return {any} The value.
 */
export function getValueFromParameter(value: any): any;
/**
 * Gets the object data that can be shared between different rendering steps.
 *
 * @private
 * @param {Object} object - The object to get the data for.
 * @return {Object} The object data.
 */
export function getDataFromObject(object: Object): Object;
/**
 * Converts the given array buffer to a Base64 string.
 *
 * @private
 * @method
 * @param {ArrayBuffer} arrayBuffer - The array buffer.
 * @return {string} The Base64 string.
 */
export function arrayBufferToBase64(arrayBuffer: ArrayBuffer): string;
/**
 * Merges the given node build contexts into a new context, the data of the source context takes precedence.
 * The node overrides of both contexts are merged as well, so the overrides of the target context still
 * apply unless the source context overrides the same node.
 *
 * @private
 * @method
 * @param {Object} target - The context to merge into, e.g. the outer context.
 * @param {Object} source - The context to merge, e.g. the inner context.
 * @return {Object} The merged context.
 */
export function mergeContext(target: Object, source: Object): Object;
/**
 * Converts the given Base64 string to an array buffer.
 *
 * @private
 * @method
 * @param {string} base64 - The Base64 string.
 * @return {ArrayBuffer} The array buffer.
 */
export function base64ToArrayBuffer(base64: string): ArrayBuffer;
export function isArrayAsParameter(params: any): any;
export function hashString(str: string): number;
export function hashArray(array: Array<number>): number;
export function hash(...params: number[]): number;
