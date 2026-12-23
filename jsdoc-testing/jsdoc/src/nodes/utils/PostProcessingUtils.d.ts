/**
 * Returns `true` if the given depth value belongs to the background, i.e. the cleared
 * far plane.
 *
 * @tsl
 * @function
 * @param {Node<float>} depth - The depth value.
 * @return {Node<bool>} Whether the depth value belongs to the background.
 */
export const isBackgroundDepth: () => void;
/**
 * Returns `true` if the given depth value is in front of the reference depth value, i.e. closer
 * to the camera.
 *
 * @tsl
 * @function
 * @param {Node<float>} depth - The depth value.
 * @param {Node<float>} referenceDepth - The reference depth value.
 * @return {Node<bool>} Whether the depth value is in front of the reference depth value.
 */
export const isDepthInFront: () => void;
/**
 * Computes a position in view space based on a fragment's screen position expressed as uv coordinates, the fragments
 * depth value and the camera's inverse projection matrix.
 *
 * @tsl
 * @function
 * @param {Node<vec2>} screenPosition - The fragment's screen position expressed as uv coordinates (origin at the top-left, like {@link screenUV}).
 * @param {Node<float>} depth - The fragment's raw depth buffer value (not linearized).
 * @param {Node<mat4>} projectionMatrixInverse - The camera's inverse projection matrix.
 * @return {Node<vec3>} The fragments position in view space.
 */
export const getViewPosition: () => void;
/**
 * Computes a screen position expressed as uv coordinates based on a fragment's position in view space
 * and the camera's projection matrix
 *
 * @tsl
 * @function
 * @param {Node<vec3>} viewPosition - The fragments position in view space.
 * @param {Node<mat4>} projectionMatrix - The camera's projection matrix.
 * @return {Node<vec2>} The fragment's screen position expressed as uv coordinates.
 */
export const getScreenPosition: () => void;
/**
 * Converts a clip-space position into a screen position expressed as uv coordinates.
 *
 * @tsl
 * @function
 * @param {Node<vec4>} clipPosition - The position in clip space.
 * @return {Node<vec2>} The screen position expressed as uv coordinates.
 */
export const getScreenPositionFromClip: () => void;
/**
 * Computes a screen position expressed as uv coordinates and the depth value based on a fragment's
 * position in view space and the camera's projection matrix. The inverse of {@link getViewPosition}.
 *
 * @tsl
 * @function
 * @param {Node<vec3>} viewPosition - The fragments position in view space.
 * @param {Node<mat4>} projectionMatrix - The camera's projection matrix.
 * @return {Node<vec3>} The screen position expressed as uv coordinates (xy) and the depth value (z).
 */
export const getScreenPositionAndDepth: () => void;
/**
 * Computes a normal vector based on depth data. Can be used as a fallback when no normal render
 * target is available or if flat surface normals are required.
 *
 * @tsl
 * @function
 * @param {Node<vec2>} uv - The texture coordinate.
 * @param {DepthTexture} depthTexture - The depth texture.
 * @param {Node<mat4>} projectionMatrixInverse - The camera's inverse projection matrix.
 * @return {Node<vec3>} The computed normal vector in view space.
 */
export const getNormalFromDepth: () => void;
/**
 * Interleaved Gradient Noise (IGN) from Jimenez 2014.
 *
 * IGN has "low discrepancy" resulting in evenly distributed samples. It's superior compared to
 * default white noise, blue noise or Bayer.
 *
 * References:
 * - {@link https://www.iryoku.com/next-generation-post-processing-in-call-of-duty-advanced-warfare/}
 * - {@link https://blog.demofox.org/2022/01/01/interleaved-gradient-noise-a-different-kind-of-low-discrepancy-sequence/}
 *
 * @tsl
 * @function
 * @param {Node<vec2>} position - The input position, usually screen coordinates.
 * @return {Node<float>} The noise value.
 */
export const interleavedGradientNoise: () => void;
/**
 * Sanitizes the given color so it is safe for half float render targets.
 * NaN and negative values become `0`, values above the half float range,
 * including infinity, become `65504`.
 *
 * @tsl
 * @function
 * @param {Node<vec4>} color - The color to sanitize.
 * @return {Node<vec4>} The sanitized color.
 */
export const safeHalfFloat: () => void;
/**
 * Vogel disk sampling for uniform circular distribution.
 *
 * This function generates sample points distributed uniformly on a disk using the golden angle,
 * resulting in an efficient low-discrepancy sequence for sampling. The rotation parameter (phi)
 * allows randomizing the pattern per-pixel when combined with IGN.
 *
 * @tsl
 * @function
 * @param {Node<int>} sampleIndex - The index of the current sample (0-based).
 * @param {Node<int>} samplesCount - The total number of samples.
 * @param {Node<float>} phi - Rotation angle in radians (typically from IGN * 2π).
 * @return {Node<vec2>} A 2D point on the unit disk.
 */
export const vogelDiskSample: () => void;
