/**
 * Smoke, whose billows are carved out of the smooth volume of the particles. The `value` of the particles
 * softens it, by default this is their age.
 *
 * @augments VolumetricParticlesMaterial
 * @three_import import { VolumetricSmokeMaterial } from 'three/addons/materials/VolumetricSmokeMaterial.js';
 */
export class VolumetricSmokeMaterial extends VolumetricParticlesMaterial {
    /**
     * This flag can be used for type testing.
     *
     * @type {boolean}
     * @readonly
     * @default true
     */
    readonly isVolumetricSmokeMaterial: boolean;
    /**
     * The speed at which the detail rises.
     *
     * @type {number}
     * @default 1
     */
    detailSpeed: number;
    /**
     * The contrast between the dense and the hollow parts.
     *
     * @type {number}
     * @default 1
     */
    contrast: number;
    /**
     * How much the detail eats the border.
     *
     * @type {number}
     * @default 1
     */
    erosion: number;
    /**
     * The softness of the border.
     *
     * @type {number}
     * @default 1
     */
    softness: number;
    /**
     * The density of the folded sheets.
     *
     * @type {number}
     * @default 1
     */
    folds: number;
    /**
     * How dark the hollow parts are.
     *
     * @type {number}
     * @default 1
     */
    relief: number;
    _detailOffset: import("three/webgpu").Node;
    setupPoint(inputs: any): {
        density: any;
        value: null;
        height: any;
        lump: any;
    };
    setupShape(inputs: any): {
        shape: any;
        value: any;
        ridge: any;
        getRelief: () => any;
    };
}
import { VolumetricParticlesMaterial } from './VolumetricParticlesMaterial.js';
