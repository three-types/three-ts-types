/**
 * A marching cubes implementation.
 *
 * Based on: {@link http://webglsamples.org/blob/blob.html}
 *
 * @augments Mesh
 * @three_import import { MarchingCubes } from 'three/addons/objects/MarchingCubes.js';
 */
export class MarchingCubes extends Mesh {
    /**
     * Constructs a new marching cubes instance.
     *
     * @param {number} resolution - The effect's resolution.
     * @param {Material} material - The cube's material.
     * @param {boolean} [enableUvs=false] - Whether texture coordinates should be generated or not.
     * @param {boolean} [enableColors=false] - Whether vertex colors should be generated or not.
     * @param {number} [maxPolyCount=10000] - The maximum number of triangles in the geometry buffers.
     */
    constructor(resolution: number, material: Material, enableUvs?: boolean, enableColors?: boolean, maxPolyCount?: number);
    /**
     * This flag can be used for type testing.
     *
     * @type {boolean}
     * @readonly
     * @default true
     */
    readonly isMarchingCubes: boolean;
    /**
     * The isosurface threshold.
     *
     * @type {number}
     * @default 80
     */
    isolation: number;
    resolution: number;
    size: number;
    size2: number;
    size3: number;
    halfsize: number;
    delta: number;
    yd: number;
    zd: number;
    field: Float32Array<ArrayBuffer>;
    palette: Float32Array<ArrayBuffer> | null;
    indexArray: Uint16Array<ArrayBuffer> | Uint32Array<ArrayBuffer>;
    positionArray: Float32Array<ArrayBuffer>;
    normalArray: Float32Array<ArrayBuffer>;
    uvArray: Float32Array<ArrayBuffer> | null;
    colorArray: Float32Array<ArrayBuffer> | null;
    _enableUvs: boolean;
    _enableColors: boolean;
    _maxIndexCount: number;
    _maxVertexCount: number;
    _vertexCount: number;
    _indexCount: number;
    _overflow: boolean;
    _paletteWeight: Float32Array<ArrayBuffer> | null;
    _paletteDirty: boolean;
    _planeValues: Float32Array<ArrayBuffer>;
    _wordsPerRow: number;
    _bits0: Uint32Array<ArrayBuffer>;
    _bits1: Uint32Array<ArrayBuffer>;
    _packedSliceOr: number;
    _packedSliceAnd: number;
    _edgeX0: Int32Array<ArrayBuffer>;
    _edgeX1: Int32Array<ArrayBuffer>;
    _edgeY0: Int32Array<ArrayBuffer>;
    _edgeY1: Int32Array<ArrayBuffer>;
    _edgeZ0: Int32Array<ArrayBuffer>;
    _normalSlice0: Float32Array<ArrayBuffer>;
    _normalSlice1: Float32Array<ArrayBuffer>;
    _normalStamp0: Int32Array<ArrayBuffer>;
    _normalStamp1: Int32Array<ArrayBuffer>;
    _stamp: number;
    _stamp0: number;
    _stamp1: number;
    _blurBuffer: Float32Array<ArrayBuffer> | null;
    _blurRow0: Float32Array<ArrayBuffer> | null;
    _blurRow1: Float32Array<ArrayBuffer> | null;
    set enableUvs(value: boolean);
    /**
     * Whether texture coordinates should be generated or not.
     *
     * @type {boolean}
     * @default false
     */
    get enableUvs(): boolean;
    set enableColors(value: boolean);
    /**
     * Whether vertex colors should be generated or not.
     *
     * @type {boolean}
     * @default false
     */
    get enableColors(): boolean;
    /**
     * Initializes or resizes the scalar field and working slices for the given resolution.
     *
     * @param {number} resolution - The voxel grid resolution along each axis.
     */
    init(resolution: number): void;
    /**
     * Adds a reciprocal ball (nice and blobby) that, to be fast, fades to zero after
     * a fixed distance, determined by strength and subtract.
     *
     * @param {number} ballx - The x-coordinate of the ball.
     * @param {number} bally - The y-coordinate of the ball.
     * @param {number} ballz - The z-coordinate of the ball.
     * @param {number} strength - The strength factor.
     * @param {number} subtract - The subtract factor.
     * @param {Color} colors - The color.
     */
    addBall(ballx: number, bally: number, ballz: number, strength: number, subtract: number, colors: Color): void;
    /**
     * Adds a plane along the x-axis.
     *
     * @param {number} strength - The strength factor.
     * @param {number} subtract - The subtract factor.
     */
    addPlaneX(strength: number, subtract: number): void;
    /**
     * Adds a plane along the y-axis.
     *
     * @param {number} strength - The strength factor.
     * @param {number} subtract - The subtract factor.
     */
    addPlaneY(strength: number, subtract: number): void;
    /**
     * Adds a plane along the z-axis.
     *
     * @param {number} strength - The strength factor.
     * @param {number} subtract - The subtract factor.
     */
    addPlaneZ(strength: number, subtract: number): void;
    /**
     * Sets the cell value for the given coordinates.
     *
     * @param {number} x - The x value.
     * @param {number} y - The y value.
     * @param {number} z - The z value.
     * @param {number} value - The value to set.
     */
    setCell(x: number, y: number, z: number, value: number): void;
    /**
     * Returns the cell value for the given coordinates.
     *
     * @param {number} x - The x value.
     * @param {number} y - The y value.
     * @param {number} z - The z value.
     * @return {number} The value.
     */
    getCell(x: number, y: number, z: number): number;
    /**
     * Applies a symmetric 3x3x3 box blur blended with the original field by the given intensity.
     *
     * @param {number} [intensity=1] - The intensity of the blur.
     */
    blur(intensity?: number): void;
    /**
     * Resets the effect.
     */
    reset(): void;
    /**
     * Updates the effect.
     */
    update(): void;
    _swapSlices(): void;
    _computePlaneValues(strength: any, subtract: any): number;
    _packSlice(z: any, targetBits: any): void;
    _polygonizeCell(x: any, y: any, z: any, fx: any, fy: any, fz: any, q0: any, xy0: any, cubeindex: any): boolean;
    _emitEdge(q1: any, xy1: any, px: any, py: any, pz: any, axis: any, upper: any): number;
}
export const edgeTable: Uint16Array<ArrayBuffer>;
export const triTable: Int8Array<ArrayBuffer>;
import { Mesh } from 'three';
import { Color } from 'three';
