"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

function Rig({ reduced }: { reduced: boolean }) {
  useFrame((state, delta) => {
    const targetX = reduced ? 0 : state.pointer.x * 0.42;
    const targetY = 0.48 + (reduced ? 0 : state.pointer.y * 0.1);
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetX, 2.2, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetY, 2.2, delta);
    state.camera.lookAt(0, -0.2, 0);
  });
  return null;
}

function Volume({ color, reduced }: { color: string; reduced: boolean }) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uColor: { value: new THREE.Color(color) },
          uTime: { value: 0 },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec2 vUv;
          uniform vec3 uColor;
          uniform float uTime;
          void main() {
            float along = smoothstep(0.02, 0.22, vUv.y) * (1.0 - smoothstep(0.62, 1.0, vUv.y));
            float across = exp(-pow((vUv.x - 0.5) * 2.4, 2.0));
            float drift = 0.62 + 0.38 * sin(uTime * 0.4 + vUv.y * 6.0);
            gl_FragColor = vec4(uColor, along * across * 0.34 * drift);
          }
        `,
      }),
    [],
  );

  const mesh = useRef<THREE.Mesh>(null);

  useEffect(() => () => material.dispose(), [material]);

  useFrame(({ clock }) => {
    material.uniforms.uTime.value = reduced ? 0.8 : clock.elapsedTime;
    material.uniforms.uColor.value.set(color);
    if (!mesh.current || reduced) return;
    mesh.current.rotation.z = -0.62 + Math.sin(clock.elapsedTime * 0.2) * 0.22;
    mesh.current.position.x = Math.sin(clock.elapsedTime * 0.16) * 0.9;
  });

  return (
    <mesh ref={mesh} position={[0.2, 1.7, -1.4]} rotation={[0.25, 0.15, -0.55]}>
      <coneGeometry args={[1.7, 6.8, 48, 1, true]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

function Sweep({ color, reduced }: { color: string; reduced: boolean }) {
  const light = useRef<THREE.SpotLight>(null);
  useFrame(({ clock }) => {
    if (!light.current) return;
    const t = reduced ? 0.6 : clock.elapsedTime;
    light.current.position.x = Math.sin(t * 0.28) * 3.6;
    light.current.position.z = 2.2 + Math.cos(t * 0.28) * 1.2;
    light.current.color.set(color);
  });
  return (
    <spotLight
      ref={light}
      position={[2.2, 4.4, 2.6]}
      angle={0.46}
      penumbra={1}
      intensity={110}
      distance={18}
      decay={2}
      color={color}
    />
  );
}

function Floor({ color }: { color: string }) {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.08, 0]} receiveShadow>
        <circleGeometry args={[8, 96]} />
        <meshStandardMaterial color="#080a10" metalness={0.94} roughness={0.24} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.055, 0]}>
        <ringGeometry args={[2.05, 2.08, 120]} />
        <meshBasicMaterial color={color} transparent opacity={0.85} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.06, 0]}>
        <ringGeometry args={[3.25, 3.265, 120]} />
        <meshBasicMaterial color="#f3efe6" transparent opacity={0.14} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.07, 0]}>
        <circleGeometry args={[1.15, 48]} />
        <meshBasicMaterial color={color} transparent opacity={0.16} />
      </mesh>
    </group>
  );
}

export default function StudioCanvas({ color, reduced }: { color: string; reduced: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.48, 6.5], fov: 30 }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      onCreated={({ scene }) => {
        scene.background = new THREE.Color("#07080c");
        scene.fog = new THREE.Fog("#07080c", 6.5, 13.5);
      }}
    >
      <Rig reduced={reduced} />
      <ambientLight intensity={0.16} />
      <spotLight position={[-3.4, 3.2, 2.2]} angle={0.6} penumbra={1} intensity={26} color="#c9dbff" />
      <spotLight position={[0.2, 5.4, 0.8]} angle={0.48} penumbra={0.9} intensity={30} color="#f6f1e8" />
      <Sweep color={color} reduced={reduced} />
      <Volume color={color} reduced={reduced} />
      <Floor color={color} />
    </Canvas>
  );
}
