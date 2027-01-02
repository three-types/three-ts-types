import { vec3 } from "three/tsl";
import { LightingContext, NodeBuilder, PhysicalLightingModel } from "three/webgpu";

interface CustomContext {
    customValue: number;
}

function useNodeBuilderContext(builder: NodeBuilder) {
    const { irradiance, lightingModel } = builder.context;

    // @ts-expect-error irradiance may be undefined outside lighting passes
    irradiance.addAssign(vec3(1));

    if (lightingModel instanceof PhysicalLightingModel && lightingModel.clearcoatRadiance) {
        lightingModel.clearcoatRadiance.addAssign(vec3(0.25));
    }
}

function useLightingContext(builder: NodeBuilder) {
    const { irradiance, radiance, ambientOcclusion, reflectedLight } = builder.context as LightingContext;

    radiance.addAssign(irradiance);
    reflectedLight.directDiffuse.addAssign(irradiance);
    reflectedLight.indirectDiffuse.addAssign(irradiance.mul(ambientOcclusion));
}

function useCustomContext(builder: NodeBuilder, customContext: CustomContext) {
    // Interfaces have no implicit index signature, so these fail if the index signature is `unknown`.
    builder.context = customContext;
    const { customValue } = builder.context as CustomContext;

    return customValue;
}

export { useCustomContext, useLightingContext, useNodeBuilderContext };
