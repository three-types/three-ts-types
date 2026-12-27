/**
 * Samples the packed SH atlas and evaluates L2 irradiance for the given normal.
 *
 * The atlas stores the seven RGBA sub-volumes stacked along Z, each occupying
 * `( nz + 2 )` slices: one padding slice (a copy of the nearest edge slice) at
 * each end to prevent color bleeding when the hardware trilinear filter reads
 * across a sub-volume boundary.
 *
 * @tsl
 * @function
 * @param {Texture3DNode} atlas - The atlas texture node.
 * @param {Node<vec3>} uvw - The probe-grid sample coordinate (texel centers).
 * @param {Node<vec3>} res - The probe resolution.
 * @param {Node<vec3>} normal - The world-space normal.
 * @return {Node<vec3>} The non-negative irradiance.
 */
export function evaluateGridIrradiance(atlas: Texture3DNode, uvw: Node<any>, res: Node<any>, normal: Node<any>): Node<any>;
export const ATLAS_PADDING: 1;
/**
 * The light node that applies a {@link LightProbeGrid} to the scene. It samples
 * the baked L2 spherical-harmonic atlas at the surface position and adds the
 * resulting irradiance to the lighting context, so every standard node material
 * picks up the grid automatically (same role as the WebGL `lights_fragment_begin`
 * integration).
 *
 * @private
 * @augments AnalyticLightNode
 */
export class LightProbeGridNode extends AnalyticLightNode {
    constructor(light?: null);
    _min: import("three/webgpu").UniformNode;
    _max: import("three/webgpu").UniformNode;
    _resolution: import("three/webgpu").UniformNode;
    _intensity: import("three/webgpu").UniformNode;
    _priority: import("three/webgpu").UniformNode;
    setup(builder: any): void;
}
import { AnalyticLightNode } from 'three/webgpu';
