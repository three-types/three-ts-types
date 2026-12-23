/**
 * @module LuminosityHighPassShader
 * @three_import import { LuminosityHighPassShader } from 'three/addons/shaders/LuminosityHighPassShader.js';
 */
/**
 * Luminosity high pass shader. The output is clamped to the half float range,
 * so the shader is supposed to render into a half float render target.
 *
 * @constant
 * @type {ShaderMaterial~Shader}
 */
export const LuminosityHighPassShader: ShaderMaterial;
