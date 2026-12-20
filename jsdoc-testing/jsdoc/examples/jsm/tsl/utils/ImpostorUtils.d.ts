/**
 * @module ImpostorUtils
 * @three_import import { impostorBlendDither, impostorBlendLinear } from 'three/addons/tsl/utils/ImpostorUtils.js';
 */
/**
 * Blends the views of an impostor with a dither: one of the two nearest elevation rows is picked per pixel, and its
 * two views nearest to the azimuth of the camera are blended, weighted by their coverage. It samples half the views
 * of {@link impostorBlendLinear}, but the dither shows a pattern where the impostor is large on the screen.
 *
 * @tsl
 * @function
 * @param {Object} inputs - The input parameter object.
 * @param {ImpostorAtlas} inputs.atlas - The atlas.
 * @param {string} inputs.name - The name of the output.
 * @param {Node<float>} inputs.row - The row of views at the elevation of the camera, with its fraction between two rows.
 * @param {Node<float>} inputs.blend - The blend of the two views nearest to the azimuth of the camera.
 * @return {Node<vec4>} The value of the output.
 */
export const impostorBlendDither: () => void;
/**
 * Blends the views of an impostor linearly: the views of the two nearest elevation rows and of the two nearest
 * azimuths, weighted by their coverage. The default of {@link ImpostorAtlas#impostorBlendNode}.
 *
 * @tsl
 * @function
 * @param {Object} inputs - The input parameter object.
 * @param {ImpostorAtlas} inputs.atlas - The atlas.
 * @param {string} inputs.name - The name of the output.
 * @param {Node<float>} inputs.row - The row of views at the elevation of the camera, with its fraction between two rows.
 * @param {Node<float>} inputs.blend - The blend of the two views nearest to the azimuth of the camera.
 * @return {Node<vec4>} The value of the output.
 */
export const impostorBlendLinear: () => void;
