import { useLoader } from "@react-three/fiber";
import { RigidBody } from "@react-three/rapier";
import { memo, useMemo } from "react";
import {
  Group,
  Light,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
} from "three";
import { GLTFLoader } from "three/examples/jsm/Addons.js";

const City = () => {
  const gltf = useLoader(GLTFLoader, "/models/city.glb");
  const scene = gltf.scene.clone(true);

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((object) => {
      if (object instanceof Mesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }

      if (object instanceof Light) {
        object.intensity *= 0.01; // Adjust multiplier if too dim
        object.castShadow = true;
      }
    });
    return clone;
  }, [scene]);

  return (
    <RigidBody
      type="fixed"
      colliders="trimesh"
      rotation={[0, -Math.PI / 2, 0]}
      position={[0, 0, 0]}
    >
      <primitive object={clonedScene} />
    </RigidBody>
  );
};

export default memo(City);
