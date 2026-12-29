/**
 * Marches a screen-space ray through the depth one sample at a time, inside the calling TSL function.
 *
 * @param {TextureNode} depthNode - The depth of the scene being traced.
 * @param {Node<vec3>} origin - Start UV and projected depth.
 * @param {Node<vec3>} end - End UV and projected depth.
 * @param {Object} options - Traversal configuration.
 * @param {Node<int>} options.steps - The number of samples.
 * @param {Function} options.parameter - Returns the ray parameter of a sample index.
 * @param {Node<float>} options.near - The camera's near value.
 * @param {Node<float>} options.far - The camera's far value.
 * @param {Function} [options.acceptHit] - TSL predicate accepting (UV, parameter, raw depth). With `refine` it also
 * receives the parameter of the previous sample, to widen its tolerance to the step, and tests the refined hit without it.
 * @param {boolean} [options.refine=false] - Whether a hit is bisected towards the sample before it, where the ray was in front.
 * @param {Function} [options.refineHit] - TSL predicate (UV, parameter, raw depth): whether the ray can hit the surface it is behind at a bisection sample.
 * @return {Object} Hit flag, UV, raw depth and parameter.
 */
export function traceLinear(
    depthNode: TextureNode,
    origin: Node<vec3>,
    end: Node<vec3>,
    { steps, parameter, near, far, acceptHit, refine, refineHit }: {
        steps: Node<any>;
        parameter: Function;
        near: Node<any>;
        far: Node<any>;
        acceptHit?: Function | undefined;
        refine?: boolean | undefined;
        refineHit?: Function | undefined;
    },
): Object;
