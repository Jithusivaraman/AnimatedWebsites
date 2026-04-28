"use client";

import { useRef, useMemo } from "react";
import { Group, Shape } from "three";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Center } from "@react-three/drei";
import * as THREE from "three";

if (typeof window !== 'undefined') { gsap.registerPlugin(ScrollTrigger); }

export default function WatchModel() {
  const groupRef = useRef<Group>(null);
  
  const strapTopRef = useRef<Group>(null);
  const strapBottomRef = useRef<Group>(null);
  const caseRef = useRef<Group>(null);
  const bezelRef = useRef<Group>(null);
  const glassRef = useRef<Group>(null);
  const dialRef = useRef<Group>(null);
  const gearsRef = useRef<Group>(null);

  useGSAP(() => {
    if (!groupRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#scroll-container",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
      }
    });

    // 0 to 30% - Explode
    tl.to(strapTopRef.current!.position, { y: 4, z: -1, duration: 2 }, 0);
    tl.to(strapBottomRef.current!.position, { y: -4, z: -1, duration: 2 }, 0);
    tl.to(caseRef.current!.position, { z: -2, duration: 2 }, 0);
    tl.to(bezelRef.current!.position, { z: 2, duration: 2 }, 0);
    tl.to(glassRef.current!.position, { z: 3.5, y: 0.5, duration: 2 }, 0);
    tl.to(dialRef.current!.position, { z: 1, duration: 2 }, 0);
    tl.to(gearsRef.current!.position, { z: 0, duration: 2 }, 0);

    tl.to(caseRef.current!.rotation, { x: Math.PI / 12, y: Math.PI / 8, duration: 2 }, 0);
    tl.to(bezelRef.current!.rotation, { x: -Math.PI / 12, y: -Math.PI / 8, duration: 2 }, 0);
    tl.to(glassRef.current!.rotation, { x: -Math.PI / 8, duration: 2 }, 0);

    // Keep apart
    tl.to({}, { duration: 2 }); 

    // Reassemble
    tl.to([
      strapTopRef.current!.position,
      strapBottomRef.current!.position,
      caseRef.current!.position, 
      bezelRef.current!.position,
      glassRef.current!.position, 
      dialRef.current!.position, 
      gearsRef.current!.position
    ], {
      x: 0, y: 0, z: 0, duration: 2, ease: "power3.inOut"
    });
    
    tl.to([
      caseRef.current!.rotation, 
      bezelRef.current!.rotation,
      glassRef.current!.rotation
    ], {
      x: 0, y: 0, z: 0, duration: 2, ease: "power3.inOut"
    }, "<");

  });

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
    }
  });

  const goldMaterial = <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.15} />;
  const blackCeramicMaterial = <meshStandardMaterial color="#111" metalness={0.4} roughness={0.2} />;
  const darkMetalMaterial = <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.3} />;
  const silverMaterial = <meshStandardMaterial color="#e0e0e0" metalness={0.9} roughness={0.1} />;
  const glassMaterial = <meshPhysicalMaterial transmission={1} opacity={1} roughness={0} metalness={0.1} ior={1.5} thickness={0.1} color="#ffffff" />;
  const rubberMaterial = <meshStandardMaterial color="#080808" metalness={0.1} roughness={0.9} />;

  // Create Tonneau Shape
  const tonneauShape = useMemo(() => {
    const shape = new THREE.Shape();
    const w = 1.4;
    const h = 1.8;
    const r = 0.4;
    
    shape.moveTo(-w + r, -h);
    shape.quadraticCurveTo(0, -h - 0.2, w - r, -h); // bottom bulge
    shape.quadraticCurveTo(w, -h, w, -h + r);
    shape.quadraticCurveTo(w + 0.2, 0, w, h - r); // right bulge
    shape.quadraticCurveTo(w, h, w - r, h);
    shape.quadraticCurveTo(0, h + 0.2, -w + r, h); // top bulge
    shape.quadraticCurveTo(-w, h, -w, h - r);
    shape.quadraticCurveTo(-w - 0.2, 0, -w, -h + r); // left bulge
    shape.quadraticCurveTo(-w, -h, -w + r, -h);
    return shape;
  }, []);

  const bezelShape = useMemo(() => {
    const shape = new THREE.Shape();
    // outer
    const w = 1.35;
    const h = 1.75;
    const r = 0.35;
    shape.moveTo(-w + r, -h);
    shape.quadraticCurveTo(0, -h - 0.15, w - r, -h);
    shape.quadraticCurveTo(w, -h, w, -h + r);
    shape.quadraticCurveTo(w + 0.15, 0, w, h - r);
    shape.quadraticCurveTo(w, h, w - r, h);
    shape.quadraticCurveTo(0, h + 0.15, -w + r, h);
    shape.quadraticCurveTo(-w, h, -w, h - r);
    shape.quadraticCurveTo(-w - 0.15, 0, -w, -h + r);
    shape.quadraticCurveTo(-w, -h, -w + r, -h);
    
    // inner hole
    const hole = new THREE.Path();
    const hw = 1.0;
    const hh = 1.3;
    const hr = 0.3;
    hole.moveTo(-hw + hr, -hh);
    hole.quadraticCurveTo(0, -hh - 0.1, hw - hr, -hh);
    hole.quadraticCurveTo(hw, -hh, hw, -hh + hr);
    hole.quadraticCurveTo(hw + 0.1, 0, hw, hh - hr);
    hole.quadraticCurveTo(hw, hh, hw - hr, hh);
    hole.quadraticCurveTo(0, hh + 0.1, -hw + hr, hh);
    hole.quadraticCurveTo(-hw, hh, -hw, hh - hr);
    hole.quadraticCurveTo(-hw - 0.1, 0, -hw, -hh + hr);
    hole.quadraticCurveTo(-hw, -hh, -hw + hr, -hh);
    shape.holes.push(hole);
    
    return shape;
  }, []);

  const extrudeSettings = { depth: 0.4, bevelEnabled: true, bevelSegments: 3, steps: 2, bevelSize: 0.05, bevelThickness: 0.05 };
  const bezelExtrudeSettings = { depth: 0.15, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: 0.03, bevelThickness: 0.03 };

  return (
    <group ref={groupRef} scale={1.2}>
      
      {/* Strap Top */}
      <group ref={strapTopRef} position={[0, 0, 0]}>
        <mesh position={[0, 2.8, -0.1]} rotation={[0.2, 0, 0]}>
          <boxGeometry args={[1.6, 2.5, 0.15]} />
          {rubberMaterial}
        </mesh>
        {/* Ridges */}
        {[...Array(5)].map((_, i) => (
          <mesh key={i} position={[0, 2.0 + i * 0.4, -0.02]} rotation={[0.2, 0, 0]}>
            <boxGeometry args={[1.62, 0.05, 0.16]} />
            <meshStandardMaterial color="#111" roughness={0.8} />
          </mesh>
        ))}
      </group>

      {/* Strap Bottom */}
      <group ref={strapBottomRef} position={[0, 0, 0]}>
        <mesh position={[0, -2.8, -0.1]} rotation={[-0.2, 0, 0]}>
          <boxGeometry args={[1.6, 2.5, 0.15]} />
          {rubberMaterial}
        </mesh>
        {[...Array(5)].map((_, i) => (
          <mesh key={i} position={[0, -2.0 - i * 0.4, -0.02]} rotation={[-0.2, 0, 0]}>
            <boxGeometry args={[1.62, 0.05, 0.16]} />
            <meshStandardMaterial color="#111" roughness={0.8} />
          </mesh>
        ))}
      </group>

      {/* Main Case */}
      <group ref={caseRef}>
        <mesh position={[0, 0, -0.2]}>
          <extrudeGeometry args={[tonneauShape, extrudeSettings]} />
          {darkMetalMaterial}
        </mesh>
        {/* Crown */}
        <mesh position={[1.6, 0, 0]} rotation={[0, 0, -Math.PI/2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.4, 32]} />
          {blackCeramicMaterial}
        </mesh>
        <mesh position={[1.75, 0, 0]} rotation={[0, 0, -Math.PI/2]}>
          <cylinderGeometry args={[0.25, 0.25, 0.1, 32]} />
          {goldMaterial}
        </mesh>
        {/* Pushers */}
        <mesh position={[1.5, 0.8, -0.1]} rotation={[0, 0, -Math.PI/2 - 0.2]}>
          <boxGeometry args={[0.3, 0.4, 0.2]} />
          {blackCeramicMaterial}
        </mesh>
        <mesh position={[1.5, -0.8, -0.1]} rotation={[0, 0, -Math.PI/2 + 0.2]}>
          <boxGeometry args={[0.3, 0.4, 0.2]} />
          {blackCeramicMaterial}
        </mesh>
      </group>
      
      {/* Movement / Gears */}
      <group ref={gearsRef} position={[0, 0, 0.1]}>
        {/* Base plate */}
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[1.8, 2.4]} />
          <meshStandardMaterial color="#0a0a0a" metalness={0.8} roughness={0.6} />
        </mesh>
        {/* Abstract Skeleton Layers */}
        <mesh position={[0, 0, 0.05]}>
          <torusGeometry args={[0.8, 0.05, 16, 64]} />
          {darkMetalMaterial}
        </mesh>
        <mesh position={[0.4, 0.4, 0.08]}>
          <torusGeometry args={[0.3, 0.03, 16, 32]} />
          {silverMaterial}
        </mesh>
        <mesh position={[-0.3, -0.5, 0.07]}>
          <torusGeometry args={[0.4, 0.04, 16, 32]} />
          {goldMaterial}
        </mesh>
        {/* Tiny gears */}
        {[...Array(6)].map((_, i) => (
          <mesh key={i} position={[(Math.random()-0.5)*1.5, (Math.random()-0.5)*2, 0.1]} rotation={[0,0,Math.random()]}>
            <cylinderGeometry args={[0.15, 0.15, 0.02, 12]} />
            {i % 2 === 0 ? goldMaterial : silverMaterial}
          </mesh>
        ))}
        {/* Bridges */}
        <mesh position={[0, 0.6, 0.12]} rotation={[0, 0, 0.2]}>
          <boxGeometry args={[1.2, 0.08, 0.02]} />
          {darkMetalMaterial}
        </mesh>
        <mesh position={[0, -0.6, 0.12]} rotation={[0, 0, -0.2]}>
          <boxGeometry args={[1.2, 0.08, 0.02]} />
          {darkMetalMaterial}
        </mesh>
      </group>

      {/* Dial Elements & Hands */}
      <group ref={dialRef} position={[0, 0, 0.25]}>
        {/* Outer Ring */}
        <mesh>
          <torusGeometry args={[1.0, 0.03, 16, 64]} />
          {blackCeramicMaterial}
        </mesh>
        {/* Hour Markers */}
        {[...Array(12)].map((_, i) => (
          <mesh key={i} position={[Math.sin(i * Math.PI / 6) * 1.0, Math.cos(i * Math.PI / 6) * 1.0, 0]} rotation={[0, 0, -i * Math.PI / 6]}>
            <boxGeometry args={[0.06, 0.2, 0.04]} />
            {goldMaterial}
          </mesh>
        ))}
        {/* Hour Hand */}
        <mesh position={[0, 0.2, 0.05]}>
          <boxGeometry args={[0.08, 0.6, 0.02]} />
          {goldMaterial}
        </mesh>
        {/* Minute Hand */}
        <mesh position={[0.2, 0.2, 0.08]} rotation={[0, 0, -Math.PI/4]}>
          <boxGeometry args={[0.06, 0.8, 0.02]} />
          {goldMaterial}
        </mesh>
        {/* Center Pin */}
        <mesh position={[0, 0, 0.1]} rotation={[Math.PI/2, 0, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.05, 16]} />
          {silverMaterial}
        </mesh>
      </group>

      {/* Bezel */}
      <group ref={bezelRef} position={[0, 0, 0.35]}>
        <mesh>
          <extrudeGeometry args={[bezelShape, bezelExtrudeSettings]} />
          {blackCeramicMaterial}
        </mesh>
        {/* 6 Bezel Screws */}
        {[
          [-1.1, 1.4], [1.1, 1.4],
          [-1.25, 0], [1.25, 0],
          [-1.1, -1.4], [1.1, -1.4]
        ].map((pos, i) => (
          <group key={i} position={[pos[0], pos[1], 0.17]}>
            <mesh rotation={[Math.PI/2, 0, 0]}>
              <cylinderGeometry args={[0.08, 0.08, 0.02, 16]} />
              {silverMaterial}
            </mesh>
            {/* H-Screw slot */}
            <mesh position={[0, 0, 0.01]}>
              <boxGeometry args={[0.12, 0.03, 0.02]} />
              <meshStandardMaterial color="#000" />
            </mesh>
            <mesh position={[0, 0, 0.01]} rotation={[0,0,Math.PI/2]}>
              <boxGeometry args={[0.12, 0.03, 0.02]} />
              <meshStandardMaterial color="#000" />
            </mesh>
          </group>
        ))}
      </group>

      {/* Glass */}
      <group ref={glassRef} position={[0, 0, 0.5]}>
        {/* Approximated glass shape */}
        <mesh>
           <extrudeGeometry args={[bezelShape, { depth: 0.05, bevelEnabled: false }]} />
           {glassMaterial}
        </mesh>
      </group>

    </group>
  );
}
