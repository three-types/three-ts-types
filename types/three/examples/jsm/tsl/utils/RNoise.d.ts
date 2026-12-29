/**
 * Returns a TSL function that samples texture-free analytic R² noise.
 * Index 0 uses continuous screen pixels; other indices tile-shift with an R²
 * sequence into a 64×64 period. Values are four independent R² dimensions
 * hashed from the sample coordinates.
 *
 * @param {UniformNode<Vector2>} resolution
 * @param {number} [seed=0] - Added to the coordinate hash so each pass gets an independent R² phase.
 */
export function bindAnalyticNoise(resolution: UniformNode<Vector2>, seed?: number): () => void;
/**
 * Per-dimension steps (0.32 fixed point) of the R1, R2, R3 and R4 generalized golden ratio
 * low-discrepancy sequences: `round( fract( 1 / phi_d ** k ) * 2 ** 32 )`, where `phi_d` is the
 * real root of `x ** ( d + 1 ) = x + 1`. Multiply by a sample index as a `uint` and scale by
 * `2 ** - 32` for the sample in [0, 1). See
 * {@link https://web.archive.org/web/20250301162105/https://extremelearning.com.au/unreasonable-effectiveness-of-quasirandom-sequences/}.
 */
export const R1_STEPS: number[];
export const R2_STEPS: number[];
export const R3_STEPS: number[];
export const R4_STEPS: number[];
export function rSequence(index: Node<any>, dimensions: number): Node<any> | Node<any> | Node<any> | Node<any>;
