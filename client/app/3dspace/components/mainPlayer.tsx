import { useFrame, useThree } from "@react-three/fiber";
import {
  CapsuleCollider,
  RapierRigidBody,
  RigidBody,
} from "@react-three/rapier";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { Position } from "../types/player_with_id";
import { Vector3 } from "three";
import { useKeyboard } from "../hooks/useKeyboard";
const SPEED = 6;

type PlayerProps = {
  onPositionChange: (position: Position) => void;
  onWASDUsed: () => void;
  position: Position;
  height: number;
  width: number;
};

export default function Player({
  position,
  height,
  width,
  onPositionChange,
  onWASDUsed,
}: PlayerProps) {
  const { camera, gl } = useThree();
  const CAMERA_DISTANCE = 0.25;
  const body = useRef<RapierRigidBody>(null);
  const yaw = useRef(0);
  const pitch = useRef(0);
  const hasMovedWithWASD = useRef(false);

  const { forward, backward, left, right, jump } = useKeyboard();

  useEffect(() => {
    const canvas = gl.domElement;
    const handleMouseMove = (event: MouseEvent) => {
      if (document.pointerLockElement !== canvas) return;
      yaw.current -= event.movementX * 0.002;
      pitch.current = THREE.MathUtils.clamp(
        pitch.current - event.movementY * 0.002,
        -Math.PI / 2 + 0.01,
        Math.PI / 2 - 0.01,
      );
    };
    const requestPointerLock = () => {
      void canvas.requestPointerLock();
    };

    document.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("click", requestPointerLock);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("click", requestPointerLock);
    };
  }, [gl]);

  const elapsed = useRef(0);

  useFrame((_, delta) => {
    camera.rotation.set(pitch.current, yaw.current, 0, "YXZ");

    const rigidBody = body.current;
    if (!rigidBody) return;

    if (!hasMovedWithWASD.current && (forward || backward || left || right)) {
      hasMovedWithWASD.current = true;
      onWASDUsed();
    }

    const velocity = rigidBody.linvel();
    if (jump) {
      velocity.y = 3;
    }

    const direction = new THREE.Vector3();
    const frontVector = new Vector3(
      0,
      0,
      (backward ? 1 : 0) - (forward ? 1 : 0),
    );
    const sideVector = new Vector3((left ? 1 : 0) - (right ? 1 : 0), 0, 0);

    direction
      .subVectors(frontVector, sideVector)
      .normalize()
      .multiplyScalar(SPEED)
      .applyEuler(new THREE.Euler(0, yaw.current, 0));

    rigidBody.setLinvel(
      { x: direction.x, y: velocity.y, z: direction.z },
      true,
    );

    const currentPosition = rigidBody.translation();

    const cameraPos: Vector3 = new Vector3(
      currentPosition.x - Math.sin(yaw.current) * CAMERA_DISTANCE,
      currentPosition.y + height / 4,
      currentPosition.z - Math.cos(yaw.current) * CAMERA_DISTANCE,
    );

    camera.position.set(cameraPos.x, cameraPos.y, cameraPos.z);

    elapsed.current += delta;
    if (elapsed.current < 0.05) return;
    elapsed.current -= 0.05;
    onPositionChange(currentPosition);
  });

  return (
    <RigidBody
      ref={body}
      position={[position.x, position.y, position.z]}
      enabledRotations={[false, false, false]}
      mass={1}
      linearDamping={0}
    >
      <CapsuleCollider
        args={[height / 2.0 - CAMERA_DISTANCE, width / 2.0 + CAMERA_DISTANCE]}
      />
      <mesh castShadow receiveShadow>
        <capsuleGeometry args={[width / 2.0, height - width, 4, 8]} />
        <meshStandardMaterial emissive="orange" />
      </mesh>
    </RigidBody>
  );
}
