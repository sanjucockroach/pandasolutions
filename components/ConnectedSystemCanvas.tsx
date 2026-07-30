"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import {
  BufferGeometry,
  Group,
  Mesh,
  Vector2,
  Vector3,
} from "three";

type Props = {
  active: boolean;
  onReady: () => void;
};

const nodePositions = [
  new Vector3(-2.15, 1.05, 0.2),
  new Vector3(2.15, 0.95, -0.25),
  new Vector3(0.25, -1.8, 0.4),
] as const;

const nodeColors = ["#f26a2e", "#0f8b8d", "#4fb6ad"] as const;

function OrbitLine({
  radius,
  color,
  rotation,
}: {
  radius: number;
  color: string;
  rotation: [number, number, number];
}) {
  const geometry = useMemo(() => {
    const points = Array.from({ length: 96 }, (_, index) => {
      const angle = (index / 96) * Math.PI * 2;
      return new Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
    });
    return new BufferGeometry().setFromPoints(points);
  }, [radius]);

  return (
    <lineLoop geometry={geometry} rotation={rotation}>
      <lineBasicMaterial color={color} transparent opacity={0.28} />
    </lineLoop>
  );
}

function ConnectedScene({ active }: { active: boolean }) {
  const group = useRef<Group>(null);
  const core = useRef<Mesh>(null);
  const nodes = useRef<Array<Mesh | null>>([]);
  const nodeVelocity = useRef(nodePositions.map(() => new Vector3()));
  const rotationVelocity = useRef(new Vector2());

  useFrame((state, frameDelta) => {
    if (!active || !group.current) return;

    const delta = Math.min(frameDelta, 1 / 30);
    const targetRotationX = -state.pointer.y * 0.13;
    const targetRotationY = state.pointer.x * 0.18;

    rotationVelocity.current.x +=
      (targetRotationX - group.current.rotation.x) * 8.5 * delta;
    rotationVelocity.current.y +=
      (targetRotationY - group.current.rotation.y) * 8.5 * delta;

    const rotationalDrag = Math.exp(-7.5 * delta);
    rotationVelocity.current.multiplyScalar(rotationalDrag);
    group.current.rotation.x += rotationVelocity.current.x * delta;
    group.current.rotation.y += rotationVelocity.current.y * delta;

    const pointerX = state.pointer.x * 2.3;
    const pointerY = state.pointer.y * 1.65;
    const elapsed = state.clock.getElapsedTime();

    nodes.current.forEach((mesh, index) => {
      if (!mesh) return;

      const base = nodePositions[index];
      const velocity = nodeVelocity.current[index];
      const dx = mesh.position.x - pointerX;
      const dy = mesh.position.y - pointerY;
      const distance = Math.max(Math.hypot(dx, dy), 0.001);
      const influence = Math.max(0, 1 - distance / 1.8);
      const repelX = (dx / distance) * influence * 0.7;
      const repelY = (dy / distance) * influence * 0.7;
      const targetX = base.x + repelX;
      const targetY = base.y + repelY;
      const targetZ = base.z + Math.sin(elapsed * 0.7 + index * 1.7) * 0.07;

      velocity.x += (targetX - mesh.position.x) * 10 * delta;
      velocity.y += (targetY - mesh.position.y) * 10 * delta;
      velocity.z += (targetZ - mesh.position.z) * 8 * delta;
      velocity.multiplyScalar(Math.exp(-6.5 * delta));
      mesh.position.addScaledVector(velocity, delta);
    });

    if (core.current) {
      core.current.rotation.x = group.current.rotation.x * -0.35;
      core.current.rotation.y = group.current.rotation.y * -0.55;
    }
  });

  return (
    <group ref={group}>
      <OrbitLine radius={2.85} color="#16344a" rotation={[0.38, 0.12, -0.12]} />
      <OrbitLine radius={2.15} color="#0f8b8d" rotation={[-0.48, 0.38, 0.34]} />

      <mesh ref={core}>
        <icosahedronGeometry args={[1.05, 2]} />
        <meshStandardMaterial
          color="#16344a"
          metalness={0.12}
          roughness={0.28}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0.2, 0.1]}>
        <torusGeometry args={[1.32, 0.055, 16, 96]} />
        <meshStandardMaterial color="#f8f5ed" metalness={0.25} roughness={0.4} />
      </mesh>

      {nodePositions.map((position, index) => (
        <mesh
          key={nodeColors[index]}
          ref={(mesh) => {
            nodes.current[index] = mesh;
          }}
          position={position}
        >
          <sphereGeometry args={[index === 2 ? 0.48 : 0.58, 32, 32]} />
          <meshStandardMaterial
            color={nodeColors[index]}
            metalness={0.04}
            roughness={0.34}
          />
        </mesh>
      ))}
    </group>
  );
}

export function ConnectedSystemCanvas({ active, onReady }: Props) {
  return (
    <Canvas
      aria-hidden="true"
      camera={{ fov: 48, position: [0, 0, 7.8] }}
      dpr={[1, 1.4]}
      frameloop={active ? "always" : "demand"}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        onReady();
      }}
      style={{ touchAction: "pan-y" }}
    >
      <ambientLight intensity={1.55} />
      <directionalLight color="#ffffff" intensity={3.1} position={[4, 5, 7]} />
      <ConnectedScene active={active} />
    </Canvas>
  );
}
