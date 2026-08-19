"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Environment, PerspectiveCamera, Text } from "@react-three/drei";
import * as THREE from "three";
import { useScroll, useSpring } from "framer-motion";

// --- PROCEDURAL CITY ---
function ProceduralCity() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const lanternRef = useRef<THREE.InstancedMesh>(null);

  const buildingCount = 600;
  const lanternCount = 200;

  // Generate buildings
  const { buildingPositions, buildingColors } = useMemo(() => {
    const positions = new Float32Array(buildingCount * 3);
    const colors = new Float32Array(buildingCount * 3);
    const color = new THREE.Color();

    for (let i = 0; i < buildingCount; i++) {
      // Clear path in the middle for camera
      let x = (Math.random() - 0.5) * 120;
      if (x > -10 && x < 10) x = x > 0 ? x + 10 : x - 10;

      // Keep area around Z=-180 clear for the Temple
      let z = (Math.random() - 0.5) * 350 - 50;
      if (z > -200 && z < -160 && x > -20 && x < 20) {
        z = z - 40; // Push buildings back behind temple
      }

      const height = Math.random() * 20 + 5;
      const y = height / 2;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      color.setHSL(0.0, 0.2, Math.random() * 0.1 + 0.05);
      color.toArray(colors, i * 3);
    }
    return { buildingPositions: positions, buildingColors: colors };
  }, [buildingCount]);

  // Generate red lanterns
  const lanternPositions = useMemo(() => {
    const positions = new Float32Array(lanternCount * 3);
    for (let i = 0; i < lanternCount; i++) {
      let x = (Math.random() - 0.5) * 60;
      const z = (Math.random() - 0.5) * 350 - 50;
      const y = Math.random() * 10 + 2;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }
    return positions;
  }, [lanternCount]);

  useFrame(() => {
    if (meshRef.current) {
      const dummy = new THREE.Object3D();
      for (let i = 0; i < buildingCount; i++) {
        dummy.position.set(
          buildingPositions[i * 3],
          buildingPositions[i * 3 + 1],
          buildingPositions[i * 3 + 2]
        );
        dummy.scale.set(4, buildingPositions[i * 3 + 1] * 2, 4);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
      }
      meshRef.current.instanceMatrix.needsUpdate = true;
    }

    if (lanternRef.current) {
      const dummy = new THREE.Object3D();
      for (let i = 0; i < lanternCount; i++) {
        dummy.position.set(
          lanternPositions[i * 3],
          lanternPositions[i * 3 + 1] + Math.sin(Date.now() * 0.002 + i) * 0.5,
          lanternPositions[i * 3 + 2]
        );
        dummy.updateMatrix();
        lanternRef.current.setMatrixAt(i, dummy.matrix);
      }
      lanternRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Dark reflective ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -100]}>
        <planeGeometry args={[200, 400]} />
        <meshStandardMaterial color="#050404" roughness={0.05} metalness={0.9} />
      </mesh>

      <instancedMesh ref={meshRef} args={[undefined, undefined, buildingCount]}>
        <boxGeometry />
        <meshStandardMaterial roughness={0.7} metalness={0.2} />
      </instancedMesh>

      <instancedMesh ref={lanternRef} args={[undefined, undefined, lanternCount]}>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshBasicMaterial color="#ff0000" />
      </instancedMesh>
    </group>
  );
}

// --- CHINESE TEMPLE ---
function ProceduralTemple() {
  return (
    <group position={[0, 0, -180]}>
      {/* Base Platform */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[30, 2, 30]} />
        <meshStandardMaterial color="#333333" />
      </mesh>

      <mesh position={[0, 2.5, 0]}>
        <boxGeometry args={[26, 1, 26]} />
        <meshStandardMaterial color="#444444" />
      </mesh>

      {/* Main Building Block */}
      <mesh position={[0, 8, 0]}>
        <boxGeometry args={[16, 10, 16]} />
        <meshStandardMaterial color="#8b0000" /> {/* Deep Red */}
      </mesh>

      {/* Pillars */}
      {[[-8, -8], [8, -8], [-8, 8], [8, 8]].map((pos, i) => (
        <mesh key={i} position={[pos[0], 8, pos[1]]}>
          <cylinderGeometry args={[0.5, 0.5, 10, 16]} />
          <meshStandardMaterial color="#c1121f" />
        </mesh>
      ))}

      {/* Tier 1 Roof */}
      <mesh position={[0, 14, 0]}>
        {/* radialSegments=4 makes it a square pyramid */}
        <coneGeometry args={[14, 6, 4]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
      </mesh>
      <mesh position={[0, 14, 0]}>
        <coneGeometry args={[14.2, 5.8, 4]} />
        <meshBasicMaterial color="#ffd166" wireframe /> {/* Gold Accent */}
      </mesh>

      {/* Tier 2 Building */}
      <mesh position={[0, 19, 0]}>
        <boxGeometry args={[10, 6, 10]} />
        <meshStandardMaterial color="#8b0000" />
      </mesh>

      {/* Tier 2 Roof */}
      <mesh position={[0, 24, 0]}>
        <coneGeometry args={[9, 5, 4]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[0, 24, 0]}>
        <coneGeometry args={[9.2, 4.8, 4]} />
        <meshBasicMaterial color="#ffd166" wireframe />
      </mesh>

      {/* Glowing Orb at top */}
      <mesh position={[0, 28, 0]}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshBasicMaterial color="#ffd166" />
      </mesh>
      <pointLight position={[0, 28, 0]} intensity={100} color="#ffd166" distance={50} />

      {/* Temple Lanterns */}
      <pointLight position={[-10, 6, 10]} intensity={20} color="#ff0000" distance={30} />
      <pointLight position={[10, 6, 10]} intensity={20} color="#ff0000" distance={30} />
    </group>
  );
}

// --- CYBER AVATAR ---
function CyberAvatar({ scrollValue }: { scrollValue: any }) {
  const avatarRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!avatarRef.current) return;

    // Avatar flies forward based on scroll, stopping in front of the temple
    const scrollZ = 5 - (scrollValue.get() * 165);
    avatarRef.current.position.z = scrollZ - 8;

    avatarRef.current.position.y = 3 + Math.sin(state.clock.elapsedTime * 2) * 0.5;
    avatarRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    avatarRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.5) * 0.1;
  });

  return (
    <group ref={avatarRef}>
      <mesh position={[0, 1.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.8, 0.05, 16, 32]} />
        <meshBasicMaterial color="#ffd166" />
      </mesh>

      <mesh position={[0, 0.5, 0]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#222222" metalness={0.9} roughness={0.1} />
      </mesh>

      <mesh position={[0, 0.5, 0.35]}>
        <boxGeometry args={[0.5, 0.1, 0.1]} />
        <meshBasicMaterial color="#c1121f" />
      </mesh>

      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.5, 0.2, 1.2, 8]} />
        <meshStandardMaterial color="#111111" metalness={0.8} roughness={0.2} wireframe />
      </mesh>

      <mesh position={[0, -0.5, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial color="#ffd166" />
      </mesh>

      <pointLight position={[0, -0.5, 0]} intensity={10} color="#ffd166" distance={5} />
    </group>
  );
}

// --- STORYTELLING SCREENS ---
function StoryScreens() {
  return (
    <group>
      <Float speed={2} floatIntensity={1} position={[-6, 4, -25]} rotation={[0, 0.2, 0]}>
        <Text fontSize={1.5} color="#ffd166" maxWidth={10} textAlign="left">
          WELCOME TO\nTHE CYBER-CITY
        </Text>
      </Float>

      <Float speed={2} floatIntensity={1} position={[8, 3, -60]} rotation={[0, -0.3, 0]}>
        <Text fontSize={1.2} color="#c1121f" maxWidth={8} textAlign="right">
          ADVANCED DEVOPS\nARCHITECTURE
        </Text>
      </Float>

      <Float speed={2} floatIntensity={1} position={[-8, 5, -100]} rotation={[0, 0.4, 0]}>
        <Text fontSize={1.4} color="#ffffff" maxWidth={8} textAlign="left">
          SCALING TO\nINFINITY
        </Text>
      </Float>
    </group>
  );
}

function CameraRig({ scrollValue }: { scrollValue: any }) {
  const { camera } = useThree();

  useFrame(() => {
    // Camera travels from Z=5 down to Z=-160 (stopping just before the temple at -180)
    const z = 5 - (scrollValue.get() * 165);
    camera.position.z = z;
    camera.position.y = 3;

    // Pan slightly left/right 
    camera.position.x = Math.sin(scrollValue.get() * Math.PI * 4) * 3;

    // Always look ahead towards the temple
    camera.lookAt(camera.position.x * 0.5, 8, -180);
  });

  return null;
}

export function Canvas3D() {
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, { damping: 20, stiffness: 100 });

  return (
    <div className="fixed inset-0 z-0 w-full h-full pointer-events-none bg-[#050404]">
      <Canvas>
        <fog attach="fog" args={['#050404', 10, 80]} />

        <PerspectiveCamera makeDefault position={[0, 3, 5]} fov={60} />
        <CameraRig scrollValue={smoothScroll} />

        <ambientLight intensity={0.1} color="#ff0000" />
        <directionalLight position={[10, 20, -10]} intensity={0.5} color="#ffd166" />
        <directionalLight position={[-10, 5, -20]} intensity={1} color="#c1121f" />

        <ProceduralCity />
        <ProceduralTemple />
        <CyberAvatar scrollValue={smoothScroll} />
        <StoryScreens />

      </Canvas>
    </div>
  );
}
