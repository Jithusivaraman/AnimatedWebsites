"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import WatchModel from "./WatchModel";
import { Suspense } from "react";

export default function WatchScene() {
  return (
    <div className="fixed top-0 left-0 w-full h-screen z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 10], fov: 35 }}>
        <color attach="background" args={["#000"]} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        
        {/* Premium reflections */}
        <Environment preset="city" resolution={256}>
          <Lightformer form="rect" intensity={2} position={[5, 5, -5]} scale={[10, 10, 1]} />
          <Lightformer form="rect" intensity={2} position={[-5, 5, -5]} scale={[10, 10, 1]} />
        </Environment>

        <Suspense fallback={null}>
          <WatchModel />
        </Suspense>
      </Canvas>
    </div>
  );
}
