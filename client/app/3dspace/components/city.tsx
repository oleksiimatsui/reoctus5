import { useLoader } from "@react-three/fiber";
import { RigidBody } from "@react-three/rapier";
import { memo, useEffect, useMemo } from "react";
import {
  Euler,
  Group,
  Light,
  LoadingManager,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Quaternion,
  Vector3,
} from "three";
import { GLTFLoader } from "three/examples/jsm/Addons.js";
import Cube from "./cube";
import TextScreen from "./textScreen";
import { Text } from "@react-three/drei";

const City = ({ onLoad }: { onLoad: () => void }) => {
  const manager = useMemo(() => {
    const m = new LoadingManager();
    m.onLoad = () => onLoad?.();
    return m;
  }, [onLoad]);
  const gltf = useLoader(GLTFLoader, "/models/city.glb", (loader) => {
    loader.manager = manager;
  });

  const scene = useMemo(() => {
    const clone = gltf.scene.clone(true);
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
  }, [gltf]);

  const laptopSpawn = scene.getObjectByName("Spawn_Screen");
  const position = new Vector3();
  const rotation = new Quaternion();
  if (laptopSpawn) {
    laptopSpawn.getWorldPosition(position);
    laptopSpawn.getWorldQuaternion(rotation);
  }

  return (
    <RigidBody
      type="fixed"
      colliders="trimesh"
      rotation={[0, -Math.PI / 2, 0]}
      position={[0, 0, 0]}
    >
      <primitive object={scene} />

      <Text
        fontSize={0.1}
        lineHeight={1.3}
        position={position}
        rotation={[rotation.x, rotation.y, rotation.z]}
      >
        {`
        
        Hello!
        This is an in-browser virtual reality multiplayer world.
        What you can do:
          - Move and fly around
          - See other site visitors\n
        Planned features:
          - More interesting details and locations to discover
          - Interactive doors
          - Interactive books that you can read
          - A music room
          - Concerts with animated agents 
          
          `}
      </Text>
    </RigidBody>
  );
};

export default memo(City);
