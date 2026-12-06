import { Text } from "@react-three/drei";

type TextScreenProps = {
  children: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  fontSize?: number;
  color?: string;
  anchorX?: "left" | "center" | "right";
  anchorY?: "top" | "top-baseline" | "middle" | "bottom-baseline" | "bottom";
};

export default function TextScreen({
  children,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  fontSize = 0.5,
  color = "white",
  anchorX = "center",
  anchorY = "middle",
}: TextScreenProps) {
  return (
    <Text
      position={position}
      rotation={rotation}
      fontSize={fontSize}
      color={color}
      anchorX={anchorX}
      anchorY={anchorY}
    >
      {children}
    </Text>
  );
}
