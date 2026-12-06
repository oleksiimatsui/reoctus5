"use client";
import { Canvas } from "@react-three/fiber";
import Floor from "./floor";
import { Ref, Suspense, useCallback, useRef, useState } from "react";
import { Physics } from "@react-three/rapier";
import MainPlayer from "./mainPlayer";
import Sky from "./sky";
import { LoadingManager, NoToneMapping, PCFShadowMap } from "three";
import OtherPlayer from "./otherPlayer";
import { Client } from "@colyseus/sdk";
import { createRoomContext } from "@colyseus/react";
import { Position, UserData } from "../types/player_with_id";
import City from "./city";

const client = new Client(process.env.NEXT_PUBLIC_COLYSEUS_URL);
const { RoomProvider, useRoom, useRoomState } = createRoomContext();

function Space() {
  const playerHeight = 1.6;
  const playerWidth = 0.4;

  const [usedWASD, setUsedWASD] = useState(false);
  const [clickedScreen, setClickedScreen] = useState(false);
  const [canvasLoaded, setCanvasLoaded] = useState(false);
  const handleWASDUsed = useCallback(() => setUsedWASD(true), []);
  const handleCanvasCreated = useCallback(() => setCanvasLoaded(true), []);
  const handleCanvasClick = useCallback(() => setClickedScreen(true), []);

  const { room, error, isConnecting } = useRoom();
  const players: readonly UserData[] =
    useRoomState((state) => {
      const res: UserData[] = [];
      for (const [key, value] of state.players?.entries() ?? []) {
        if (key != room?.sessionId)
          res.push({
            id: key,
            x: value.x,
            y: value.y,
            z: value.z,
          });
      }
      return res;
    }) || [];

  const lastSentPosition: Ref<Position> = useRef({ x: 0, y: 0, z: 0 });

  const updatePlayerPosition = useCallback(
    (position: Position) => {
      const previous = lastSentPosition.current;
      if (previous == null) return;

      const distance = Math.hypot(
        position.x - previous.x,
        position.y - previous.y,
        position.z - previous.z,
      );

      if (distance < 0.01) return;

      room?.send("move", position);
      lastSentPosition.current = { ...position };
    },
    [room],
  );
  if (error) {
    console.log(error);
  }

  return (
    <>
      <div className="z-1">
        {" "}
        <div className="absolute top-0 left-0 p-1 ">
          {isConnecting && <div>Connecting...</div>}
          {error && (
            <div className="text-red-600">
              Connection error: {error.message}
            </div>
          )}
        </div>
        {canvasLoaded && (
          <div className="pointer-events-none absolute bottom-15 left-0 p-2 flex flex-col gap-2 ">
            {!usedWASD && (
              <div className="rounded-xl  bg-black px-4 py-1 text-center   text-white  ">
                Move with WASD
              </div>
            )}
            {!clickedScreen && (
              <div className="rounded-xl  bg-black px-4 py-1 text-center   text-white  ">
                Tap anywhere to unlock mouse rotation
              </div>
            )}
          </div>
        )}
      </div>

      <div className="relative h-screen w-screen bg-black">
        <Canvas
          onClick={handleCanvasClick}
          scene={{ backgroundIntensity: 0.1, environmentIntensity: 0.1 }}
          camera={{ near: 0.003, far: 1000 }}
          className="absolute inset-0"
          shadows={{ type: PCFShadowMap }}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: NoToneMapping,
          }}
        >
          <scene />
          <Suspense>
            <Sky />
            <Physics gravity={[0, -9.81, 0]} colliders={false}>
              {/* <Floor></Floor> */}
              <MainPlayer
                height={playerHeight}
                width={playerWidth}
                position={{ x: 0, y: 5, z: 0 }}
                onWASDUsed={handleWASDUsed}
                onPositionChange={updatePlayerPosition}
              />
              {/* <Cube position={[0.2, 1.5, 0.2]}></Cube>
            <Cube position={[0, 0.5, 0]}></Cube> */}
              <City onLoad={handleCanvasCreated}></City>

              {players.map((user) => (
                <OtherPlayer
                  height={playerHeight}
                  width={playerWidth}
                  key={user.id}
                  user={user}
                />
              ))}
            </Physics>
          </Suspense>
        </Canvas>
      </div>
    </>
  );
}

export default function RoomSpace() {
  if (typeof window !== "undefined") {
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const isMobileUA = /Android|iPhone|iPod|IEMobile|Opera Mini/i.test(
      navigator.userAgent,
    );
    const likelyPhone = isCoarsePointer && isMobileUA;

    if (likelyPhone) {
      return (
        <p className="mt-1 ml-1">The 3D space is not available on phones</p>
      );
    }
  }

  return (
    <RoomProvider connect={() => client.joinOrCreate("world")}>
      <Space></Space>
    </RoomProvider>
  );
}
