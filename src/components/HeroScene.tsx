"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Icosahedron, MeshWobbleMaterial, Stars, Float, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

function UniqueGeometricObject() {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = t * 0.2;
    meshRef.current.rotation.y = t * 0.3;
    meshRef.current.position.y = Math.sin(t * 0.5) * 0.2;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Icosahedron ref={meshRef} args={[1.5, 0]}>
        <MeshWobbleMaterial
          color="#8b5cf6"
          factor={0.6} // Strength of the wobble
          speed={3}   // Speed of the wobble
          roughness={0}
          metalness={1}
          emissive="#4c1d95"
          emissiveIntensity={0.5}
          wireframe={false}
        />
      </Icosahedron>
      {/* Outer wireframe for a tech look */}
      <Icosahedron args={[1.55, 0]}>
        <meshBasicMaterial color="#06b6d4" wireframe transparent opacity={0.3} />
      </Icosahedron>
    </Float>
  );
}

function DataRings() {
  const groupRef = useRef<THREE.Group>(null!);
  
  useFrame((state) => {
    groupRef.current.rotation.z = state.clock.getElapsedTime() * 0.1;
  });

  return (
    <group ref={groupRef}>
      {[...Array(3)].map((_, i) => (
        <mesh key={i} rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}>
          <torusGeometry args={[2.5 + i * 0.4, 0.01, 16, 100]} />
          <meshStandardMaterial 
            color={i % 2 === 0 ? "#8b5cf6" : "#06b6d4"} 
            emissive={i % 2 === 0 ? "#8b5cf6" : "#06b6d4"}
            emissiveIntensity={1}
            transparent
            opacity={0.5 - i * 0.1}
          />
        </mesh>
      ))}
    </group>
  );
}

function ParticleField() {
  const count = 200;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return pos;
  }, []);

  const pointsRef = useRef<THREE.Points>(null!);
  useFrame((state) => {
    pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#fff" transparent opacity={0.4} sizeAttenuation />
    </points>
  );
}

export default function HeroScene() {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={50} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#8b5cf6" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#06b6d4" />
        <spotLight position={[0, 5, 5]} angle={0.3} penumbra={1} intensity={2} castShadow />
        
        <Stars radius={100} depth={50} count={5000} factor={4} fade speed={1} />
        <UniqueGeometricObject />
        <DataRings />
        <ParticleField />
      </Canvas>
    </div>
  );
}
