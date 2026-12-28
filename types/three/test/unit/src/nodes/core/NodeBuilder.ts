import { vec3 } from "three/tsl";
import {
    LightingContext,
    LightingModel,
    Material,
    Node,
    NodeBuilder,
    NodeBuilderContext,
    PhysicalLightingModel,
} from "three/webgpu";

interface CustomContext {
    customValue: number;
}

function useNodeBuilderContext(builder: NodeBuilder) {
    const context: NodeBuilderContext = builder.context;

    // Known fields are optional because context changes across build passes.
    const material: Material | null | undefined = context.material;
    const irradiance: Node<"vec3"> | undefined = context.irradiance;
    const radiance: Node<"vec3"> | undefined = context.radiance;
    const ao: Node<"float"> | undefined = context.ambientOcclusion;
    const lightingModel: LightingModel | null | undefined = context.lightingModel;
    const custom: unknown = context.customContextValue;

    // @ts-expect-error irradiance may be undefined outside lighting passes
    context.irradiance.addAssign(vec3(1));

    if (irradiance && radiance) {
        irradiance.addAssign(vec3(0.5));
        radiance.assign(irradiance.mul(1 / Math.PI));
    }

    if (context.reflectedLight && irradiance && ao) {
        context.reflectedLight.indirectDiffuse.addAssign(irradiance.mul(ao));
    }

    if (lightingModel instanceof PhysicalLightingModel && lightingModel.clearcoatRadiance) {
        lightingModel.clearcoatRadiance.addAssign(vec3(0.25));
    }

    // Custom context bags remain assignable to NodeBuilder.context.
    builder.context = { customFlag: true };

    return { material, custom };
}

function useCustomContext(builder: NodeBuilder, customContext: CustomContext) {
    // Interfaces have no implicit index signature, so these fail if the index signature is `unknown`.
    builder.context = customContext;
    const { customValue } = builder.context as CustomContext;

    return customValue;
}

function useLightingContext(lighting: LightingContext) {
    lighting.irradiance.addAssign(vec3(1));
    lighting.radiance.addAssign(vec3(1));
    lighting.ambientOcclusion.mulAssign(0.5);
    lighting.reflectedLight.directDiffuse.addAssign(vec3(1));
}

export { useCustomContext, useLightingContext, useNodeBuilderContext };
