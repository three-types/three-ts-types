/**
 * Builds meshlets of 64 triangles and a chain of simplified levels of detail for the given geometry.
 * Identical vertices are welded first and all levels index the same vertices. The vertex data is
 * interleaved into one storage buffer and accessed through the returned functions.
 *
 * With `hierarchy`, the levels of detail are a hierarchy of clusters instead of a chain of levels: groups of
 * neighboring clusters are simplified with their shared borders locked, so each region of a large geometry
 * selects its own level without cracks. All clusters of the hierarchy form one level, each cluster stores its
 * error and the error of its parents, see CHUNK_STRIDE.
 *
 * @param {BufferGeometry} geometry - The geometry, with position and normal attributes.
 * @param {?Object} [group=null] - An optional material group whose triangles are processed independently.
 * @param {Object} [options] - The options.
 * @param {boolean} [options.hierarchy=false] - Whether the levels of detail are a hierarchy of clusters.
 * @return {Object} The meshlet data.
 */
export function createMeshlets(geometry: BufferGeometry, group?: Object | null, { hierarchy }?: {
    hierarchy?: boolean | undefined;
}): Object;
/**
 * Utilities to process geometries into clusters (meshlets) of 64 triangles with a chain of simplified
 * levels of detail, used by the meshlet drawing pipelines.
 *
 * @module MeshletGeometryUtils
 * @three_import import * as MeshletGeometryUtils from 'three/addons/utils/MeshletGeometryUtils.js';
 */
/**
 * The number of triangles of a meshlet. Meshlets are padded with degenerate triangles to this size.
 *
 * @type {number}
 * @constant
 */
export const MESHLET_SIZE: number;
/**
 * The vec4 elements of the data of a cluster: the bounding sphere, the normal cone, and for the cluster hierarchy
 * the sphere and the error of the cluster and the sphere and the error of its parents ( see createMeshlets() ):
 * [ center, radius ], [ cone axis, cutoff ], [ center, radius ], [ center, radius ], [ error, parent error, 0, 0 ].
 *
 * @type {number}
 * @constant
 */
export const CHUNK_STRIDE: number;
/**
 * The error of the clusters without parents, the roots of the cluster hierarchy.
 *
 * @type {number}
 * @constant
 */
export const ROOT_ERROR: number;
/**
 * Resolves when the meshoptimizer modules are ready to process geometries.
 *
 * @type {Promise}
 */
export const ready: Promise<any>;
/**
 * The maximum number of levels of detail of a geometry.
 *
 * @type {number}
 * @constant
 */
export const MAX_LODS: number;
