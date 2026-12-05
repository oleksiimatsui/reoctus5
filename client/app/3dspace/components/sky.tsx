import { useLoader } from "@react-three/fiber";
import {
  DirectionalLight,
  EquirectangularReflectionMapping,
  PCFShadowMap,
  Vector3,
} from "three";
import { useMemo } from "react";
import { EXRLoader } from "three/examples/jsm/Addons.js";

export default function Sky() {
  // return (
  //   <>
  //     <color attach="background" args={["#1B1B1B"]} />

  //     <directionalLight
  //       castShadow
  //       position={[0, 8, 0]}
  //       intensity={1}
  //       // Increase shadow map resolution
  //       shadow-mapSize={[2048, 2048]}
  //       // Tighten the shadow camera frustum to fit your active scene
  //       shadow-camera-left={-25}
  //       shadow-camera-right={25}
  //       shadow-camera-top={25}
  //       shadow-camera-bottom={-25}
  //       shadow-camera-near={1}
  //       shadow-camera-far={100}
  //       // Eliminate shadow acne and surface shimmering
  //       shadow-bias={-0.0005}
  //       shadow-normalBias={0.02}
  //       shadow-radius={12}
  //     />
  //   </>
  // );

  const loadedTexture = useLoader(EXRLoader, "/hdri/sky.exr");
  const texture = useMemo(() => {
    const mappedTexture = loadedTexture.clone();
    mappedTexture.mapping = EquirectangularReflectionMapping;
    return mappedTexture;
  }, [loadedTexture]);

  return (
    <>
      <primitive object={texture} attach="background" />
      <primitive object={texture} attach="environment" />

      <directionalLight
        castShadow
        position={[0, 8, 0]}
        intensity={1}
        // Increase shadow map resolution
        shadow-mapSize={[2048, 2048]}
        // Tighten the shadow camera frustum to fit your active scene
        shadow-camera-left={-25}
        shadow-camera-right={25}
        shadow-camera-top={25}
        shadow-camera-bottom={-25}
        shadow-camera-near={1}
        shadow-camera-far={100}
        // Eliminate shadow acne and surface shimmering
        shadow-bias={-0.0001}
        shadow-normalBias={0.02}
        shadow-radius={12}
      />

      {/* <pointLight
        castShadow
        position={[4, 4, 4]}
        intensity={203}
        // Increase shadow map resolution
        shadow-mapSize={[2048, 2048]}
        // Tighten the shadow camera frustum to fit your active scene
        shadow-camera-left={-25}
        shadow-camera-right={25}
        shadow-camera-top={25}
        shadow-camera-bottom={-25}
        shadow-camera-near={1}
        shadow-camera-far={100}
        // Eliminate shadow acne and surface shimmering
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
        shadow-radius={12}
      /> */}
    </>
  );
}
