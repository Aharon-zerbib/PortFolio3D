"use client";

import { useRef, Suspense, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, OrbitControls, Environment, Center, Stars, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function LoadingHandler({ onLoaded }: { onLoaded: () => void }) {
  useEffect(() => {
    onLoaded();
  }, [onLoaded]);
  return null;
}

function Fairy() {
  const { scene } = useGLTF("/laFeee.glb");
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      ref.current.rotation.y += 0.002;
    }
  });

  return (
    <Center>
      <primitive ref={ref} object={scene} scale={2} castShadow receiveShadow />
    </Center>
  );
}

export default function FairyScene({ onLoaded }: { onLoaded: () => void }) {
  return (
    <div className="w-full h-full bg-transparent">
      <Canvas shadows camera={{ position: [0, 0, 10], fov: 45 }} gl={{ alpha: true }}>
        <Suspense fallback={null}>
          <LoadingHandler onLoaded={onLoaded} />
          <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 1.75} />
          
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={2.5} color="#ec4899" />
          <pointLight position={[-10, 5, 5]} intensity={2} color="#06b6d4" />
          <pointLight position={[0, -5, 10]} intensity={1.5} color="#8b5cf6" />
          <pointLight position={[5, -5, -5]} intensity={1.2} color="#f59e0b" />
          <spotLight position={[0, 15, 0]} intensity={3} angle={0.3} penumbra={1} castShadow />

          <Stars radius={100} depth={50} count={7000} factor={4} saturation={1} fade speed={1.5} />
          <Sparkles count={150} scale={6} size={3} speed={0.6} opacity={0.8} color="#fbcfe8" />
          <Sparkles count={50} scale={10} size={2} speed={0.3} opacity={0.4} color="#67e8f9" />
          
          <Fairy />
          <Environment preset="night" />
        </Suspense>
      </Canvas>
    </div>
  );
}
