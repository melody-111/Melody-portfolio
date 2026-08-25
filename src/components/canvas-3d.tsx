"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, PerspectiveCamera, Text } from "@react-three/drei";
import * as THREE from "three";
import { useScroll, useSpring } from "framer-motion";

// ==========================================
// 1. MAJESTIC LAYERED MOUNTAINS
// ==========================================
function MountainPeaks() {
  const mountainCount = 35;
  const { positions, scales, rotations, colors } = useMemo(() => {
    const pos = [];
    const sc = [];
    const rot = [];
    const cols = [];

    const palette = [
      "#1a202c", // Deep slate
      "#13211a", // Pine shadow
      "#241d26", // Twilight plum
      "#111827", // Night rock
      "#1f2937"  // Slate grey
    ];

    for (let i = 0; i < mountainCount; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (40 + Math.random() * 60);
      const z = 30 - Math.random() * 250;
      const y = -8 + Math.random() * 6;

      pos.push([x, y, z]);
      sc.push([40 + Math.random() * 30, 60 + Math.random() * 50, 40 + Math.random() * 30]);
      rot.push([0, Math.random() * Math.PI, 0]);
      cols.push(palette[i % palette.length]);
    }
    return { positions: pos, scales: sc, rotations: rot, colors: cols };
  }, [mountainCount]);

  return (
    <group>
      {positions.map((p, i) => (
        <mesh 
          key={`mtn-${i}`} 
          position={p as [number, number, number]} 
          scale={scales[i] as [number, number, number]}
          rotation={rotations[i] as [number, number, number]}
        >
          {/* Using tetrahedron for more jagged, realistic mountain peaks */}
          <coneGeometry args={[1, 1, 4]} />
          <meshStandardMaterial 
            color={colors[i]} 
            roughness={0.9} 
            metalness={0.1}
            flatShading 
          />
        </mesh>
      ))}

      {/* Village Ground / Valley Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -5, -100]}>
        <planeGeometry args={[300, 400]} />
        <meshStandardMaterial color="#0d1117" roughness={0.9} metalness={0.1} />
      </mesh>
    </group>
  );
}

// ==========================================
// 2. TORII GATES (Japanese Shinto Theme)
// ==========================================
function ToriiGate({ position, rotation, scale = 1 }: { position: [number, number, number], rotation: [number, number, number], scale?: number }) {
  const gateColor = "#ff2a00"; // Vibrant vermilion orange-red
  const baseColor = "#1f1f1f"; // Stone base
  const topColor = "#111111"; // Black top rim

  return (
    <group position={position} rotation={rotation} scale={[scale, scale, scale]}>
      {/* Left Pillar */}
      <mesh position={[-3, 4, 0]}>
        <cylinderGeometry args={[0.4, 0.45, 8, 16]} />
        <meshStandardMaterial color={gateColor} roughness={0.6} />
      </mesh>
      <mesh position={[-3, 0.5, 0]}>
        <cylinderGeometry args={[0.55, 0.65, 1, 16]} />
        <meshStandardMaterial color={baseColor} roughness={0.9} />
      </mesh>

      {/* Right Pillar */}
      <mesh position={[3, 4, 0]}>
        <cylinderGeometry args={[0.4, 0.45, 8, 16]} />
        <meshStandardMaterial color={gateColor} roughness={0.6} />
      </mesh>
      <mesh position={[3, 0.5, 0]}>
        <cylinderGeometry args={[0.55, 0.65, 1, 16]} />
        <meshStandardMaterial color={baseColor} roughness={0.9} />
      </mesh>

      {/* Main Top Crossbar (Kasagi) with curve */}
      <mesh position={[0, 8.2, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[9.5, 0.7, 0.8]} />
        <meshStandardMaterial color={topColor} roughness={0.8} />
      </mesh>
      {/* Lower Top Crossbar (Nuki) */}
      <mesh position={[0, 6.8, 0]}>
        <boxGeometry args={[8.5, 0.5, 0.6]} />
        <meshStandardMaterial color={gateColor} roughness={0.6} />
      </mesh>
      {/* Center Tie (Gakuzuka) */}
      <mesh position={[0, 7.5, 0]}>
        <boxGeometry args={[0.4, 0.9, 0.65]} />
        <meshStandardMaterial color={gateColor} roughness={0.6} />
      </mesh>

      {/* Accent Lanterns Hanging from Torii */}
      <group position={[-2.5, 6.0, 0]}>
        <mesh>
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshBasicMaterial color="#ffaa00" />
        </mesh>
        <pointLight intensity={5} color="#ff9900" distance={8} />
      </group>
      <group position={[2.5, 6.0, 0]}>
        <mesh>
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshBasicMaterial color="#ffaa00" />
        </mesh>
        <pointLight intensity={5} color="#ff9900" distance={8} />
      </group>
    </group>
  );
}

// ==========================================
// 3. VILLAGE PATH & HOUSES
// ==========================================
function VillageHouse({ position, rotation, isLarge = false }: { position: [number, number, number], rotation: [number, number, number], isLarge?: boolean }) {
  const scale = isLarge ? 1.5 : 1;
  return (
    <group position={position} rotation={rotation} scale={[scale, scale, scale]}>
      {/* Stone Foundation */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[5, 1, 4]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.9} />
      </mesh>
      
      {/* Wood Walls */}
      <mesh position={[0, 2.5, 0]}>
        <boxGeometry args={[4.5, 3, 3.5]} />
        <meshStandardMaterial color="#3d2b1f" roughness={0.8} />
      </mesh>

      {/* Shoji Screens / Windows */}
      <mesh position={[0, 2.5, 1.8]}>
        <boxGeometry args={[2, 1.5, 0.1]} />
        <meshStandardMaterial color="#ffe5b4" emissive="#ffc872" emissiveIntensity={0.2} roughness={0.5} />
      </mesh>
      <pointLight position={[0, 2.5, 2.0]} intensity={4} color="#ffaa00" distance={10} />

      {/* Sloped Tiled Roof */}
      <mesh position={[0, 4.5, 0]}>
        <coneGeometry args={[3.8, 1.5, 4]} />
        <meshStandardMaterial color="#1a1c23" roughness={0.8} />
      </mesh>
      
      {/* Roof Ridge */}
      <mesh position={[0, 5.25, 0]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[5.2, 0.2, 0.2]} />
        <meshStandardMaterial color="#333333" roughness={0.9} />
      </mesh>
    </group>
  );
}

function VillageEnvironment() {
  const wallSegments = 28;
  const pathData = useMemo(() => {
    const list = [];
    const houseList = [];
    const toriiList = [];

    for (let i = 0; i < wallSegments; i++) {
      const z = 20 - i * 9.0;
      const x = Math.sin(i * 0.3) * 6.0;
      const nextZ = 20 - (i + 1) * 9.0;
      const nextX = Math.sin((i + 1) * 0.3) * 6.0;
      
      const angle = Math.atan2(nextX - x, nextZ - z);
      const length = Math.hypot(nextX - x, nextZ - z);
      const y = -1.0 + Math.sin(i * 0.2) * 1.5;

      list.push({ x: (x + nextX) / 2, y, z: (z + nextZ) / 2, angle, length });

      // Add Torii Gates at intervals
      if (i % 5 === 0 && i > 0 && i < 25) {
        toriiList.push({ x: (x + nextX) / 2, y, z: (z + nextZ) / 2, angle });
      }

      // Add Village Houses along the path
      if (i % 2 === 0 && i > 2 && i < 26) {
        const side = i % 4 === 0 ? 1 : -1;
        const houseX = x + Math.cos(angle) * 7 * side;
        const houseZ = z - Math.sin(angle) * 7 * side;
        houseList.push({ 
          x: houseX, 
          y: y - 0.5, 
          z: houseZ, 
          angle: angle + (side === 1 ? -Math.PI/2 : Math.PI/2),
          isLarge: i % 6 === 0
        });
      }
    }
    return { list, houseList, toriiList };
  }, [wallSegments]);

  return (
    <group>
      {/* The Central Path / Great Wall Base */}
      {pathData.list.map((seg, i) => (
        <group key={`path-${i}`} position={[seg.x, seg.y, seg.z]} rotation={[0, seg.angle, 0]}>
          {/* Main Stone Base */}
          <mesh position={[0, 1.0, 0]}>
            <boxGeometry args={[6.0, 2.0, seg.length + 0.2]} />
            <meshStandardMaterial color="#2d2624" roughness={0.8} />
          </mesh>
          {/* Paved Walkway */}
          <mesh position={[0, 2.05, 0]}>
            <boxGeometry args={[5.8, 0.1, seg.length + 0.2]} />
            <meshStandardMaterial color="#38302c" roughness={0.7} />
          </mesh>
          {/* Low Walls / Railings */}
          <mesh position={[-2.8, 2.5, 0]}>
            <boxGeometry args={[0.4, 0.8, seg.length + 0.2]} />
            <meshStandardMaterial color="#1f1a18" roughness={0.9} />
          </mesh>
          <mesh position={[2.8, 2.5, 0]}>
            <boxGeometry args={[0.4, 0.8, seg.length + 0.2]} />
            <meshStandardMaterial color="#1f1a18" roughness={0.9} />
          </mesh>
          
          {/* Path Lanterns */}
          <mesh position={[2.8, 3.2, 0]}>
            <cylinderGeometry args={[0.15, 0.15, 0.6]} />
            <meshStandardMaterial color="#ff2a00" />
          </mesh>
          <pointLight position={[2.8, 3.2, 0]} intensity={2.5} color="#ff9900" distance={6} />
        </group>
      ))}

      {/* Torii Gates */}
      {pathData.toriiList.map((t, i) => (
        <ToriiGate key={`torii-${i}`} position={[t.x, t.y + 2, t.z]} rotation={[0, t.angle, 0]} scale={1.1} />
      ))}

      {/* Village Houses */}
      {pathData.houseList.map((h, i) => (
        <VillageHouse key={`house-${i}`} position={[h.x, h.y, h.z]} rotation={[0, h.angle, 0]} isLarge={h.isLarge} />
      ))}
    </group>
  );
}

// ==========================================
// 4. AUTHENTIC TEMPLE (Red Pillars, Flared Gray Roofs)
// ==========================================
function AuthenticTemple({ position, rotation, scale = 1 }: { position: [number, number, number], rotation: [number, number, number], scale?: number }) {
  return (
    <group position={position} rotation={rotation} scale={[scale, scale, scale]}>
      {/* White Stone Terrace Base */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[16, 3, 12]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.9} />
      </mesh>
      
      {/* Inner Red Temple Hall */}
      <mesh position={[0, 5, 0]}>
        <boxGeometry args={[10, 4, 7]} />
        <meshStandardMaterial color="#8b0000" roughness={0.7} />
      </mesh>

      {/* Outer Red Pillars */}
      {[[-6.5, -4.5], [6.5, -4.5], [-6.5, 4.5], [6.5, 4.5], [-2, -4.5], [2, -4.5], [-2, 4.5], [2, 4.5]].map(([px, pz], pi) => (
        <mesh key={`pillar-${pi}`} position={[px, 5, pz]}>
          <cylinderGeometry args={[0.3, 0.35, 4, 16]} />
          <meshStandardMaterial color="#c1121f" roughness={0.5} />
        </mesh>
      ))}

      {/* Sweeping Flared Roof (Gray Tiles) */}
      <mesh position={[0, 8.5, 0]}>
        <coneGeometry args={[9.5, 3.5, 4]} />
        <meshStandardMaterial color="#2d3748" roughness={0.8} />
      </mesh>
      {/* Roof Edge Gold Trim */}
      <mesh position={[0, 8.5, 0]}>
        <coneGeometry args={[9.6, 3.4, 4]} />
        <meshBasicMaterial color="#ffd700" wireframe />
      </mesh>
      
      {/* Roof Ridge Ornaments */}
      <mesh position={[0, 10.3, 0]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[12, 0.4, 0.4]} />
        <meshStandardMaterial color="#1a202c" roughness={0.9} />
      </mesh>

      {/* Glowing Entrance Shrine */}
      <pointLight position={[0, 5, -2]} intensity={25} color="#ffc107" distance={20} />
      <mesh position={[0, 4.5, -2]}>
        <boxGeometry args={[2, 3, 1]} />
        <meshStandardMaterial color="#ffd700" emissive="#ffaa00" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

// ==========================================
// 5. REALISTIC PINE & SAKURA TREES
// ==========================================
function RealisticTree({ position, isSakura, scale = 1 }: { position: [number, number, number], isSakura: boolean, scale?: number }) {
  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Main Trunk */}
      <mesh position={[0, 2, 0]} rotation={[0.05, 0.2, -0.05]}>
        <cylinderGeometry args={[0.3, 0.6, 4, 12]} />
        <meshStandardMaterial color="#2a1b15" roughness={0.9} />
      </mesh>
      
      {/* Branches */}
      <mesh position={[0.8, 3.5, 0.5]} rotation={[0.3, 0.2, 0.8]}>
        <cylinderGeometry args={[0.15, 0.25, 2.5, 8]} />
        <meshStandardMaterial color="#2a1b15" roughness={0.9} />
      </mesh>
      <mesh position={[-0.7, 3.0, -0.4]} rotation={[-0.2, -0.4, -0.6]}>
        <cylinderGeometry args={[0.15, 0.25, 2.2, 8]} />
        <meshStandardMaterial color="#2a1b15" roughness={0.9} />
      </mesh>

      {/* Detailed Foliage Clusters */}
      {isSakura ? (
        <group position={[0, 4.2, 0]}>
          {[
            [0, 0.5, 0, 2.2], 
            [1.5, 0, 1, 1.8], 
            [-1.4, -0.5, -0.8, 1.6], 
            [0.5, -0.8, -1.2, 1.5]
          ].map(([x, y, z, s], i) => (
            <mesh key={i} position={[x, y, z]}>
              <sphereGeometry args={[s, 12, 12]} />
              <meshStandardMaterial color="#ff758f" emissive="#ff4d6d" emissiveIntensity={0.4} roughness={0.5} />
            </mesh>
          ))}
          <pointLight position={[0, 0, 0]} intensity={10} color="#ff4081" distance={10} />
        </group>
      ) : (
        <group position={[0, 4.0, 0]}>
          {[
            [0, 0.8, 0, 2.0], 
            [1.2, -0.5, 0.8, 1.6], 
            [-1.2, -0.5, -0.8, 1.6]
          ].map(([x, y, z, s], i) => (
            <mesh key={i} position={[x, y, z]}>
              <coneGeometry args={[s, s * 1.5, 8]} />
              <meshStandardMaterial color="#1e3a29" roughness={0.8} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

function VillageTrees() {
  const treeData = [
    { x: -7, y: 1.5, z: 12, sakura: true, s: 1.2 },
    { x: 7, y: 1.0, z: 5, sakura: false, s: 1.3 },
    { x: -8, y: 1.8, z: -18, sakura: true, s: 1.4 },
    { x: 8, y: 1.2, z: -40, sakura: true, s: 1.3 },
    { x: -9, y: 2.0, z: -65, sakura: false, s: 1.5 },
    { x: 7, y: 1.5, z: -95, sakura: true, s: 1.6 },
    { x: -8, y: 2.2, z: -130, sakura: true, s: 1.4 },
    { x: 8, y: 1.8, z: -160, sakura: false, s: 1.5 },
  ];

  return (
    <group>
      {treeData.map((t, i) => (
        <RealisticTree key={`tree-${i}`} position={[t.x, t.y, t.z]} isSakura={t.sakura} scale={t.s} />
      ))}
    </group>
  );
}

// ==========================================
// 6. SMOOTH REALISTIC BIRDS
// ==========================================
function SmoothBird({ offset, rx, rz, speed, phase }: { offset: [number, number, number], rx: number, rz: number, speed: number, phase: number }) {
  const birdRef = useRef<THREE.Group>(null);
  const leftWing = useRef<THREE.Mesh>(null);
  const rightWing = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime() * speed + phase;

    if (birdRef.current) {
      birdRef.current.position.x = offset[0] + Math.sin(time * 0.5) * rx;
      birdRef.current.position.y = offset[1] + Math.sin(time * 0.8) * 2;
      birdRef.current.position.z = offset[2] + Math.cos(time * 0.5) * rz;

      const heading = Math.atan2(Math.cos(time * 0.5) * rx, -Math.sin(time * 0.5) * rz);
      birdRef.current.rotation.y = heading + Math.PI / 2;
      birdRef.current.rotation.z = Math.sin(time * 0.5) * 0.3;
      birdRef.current.rotation.x = -Math.sin(time * 0.8) * 0.1;
    }

    // Smooth elegant wing flap
    const flap = Math.sin(time * 12) * 0.6;
    if (leftWing.current) leftWing.current.rotation.z = flap;
    if (rightWing.current) rightWing.current.rotation.z = -flap;
  });

  return (
    <group ref={birdRef} scale={[0.8, 0.8, 0.8]}>
      {/* Body */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.2, 1.2, 8]} />
        <meshStandardMaterial color="#ffffff" roughness={0.3} emissive="#f8fafc" emissiveIntensity={0.2} />
      </mesh>
      {/* Wings */}
      <group position={[-0.1, 0, 0]}>
        <mesh ref={leftWing} position={[-0.8, 0, 0]}>
          <boxGeometry args={[1.6, 0.04, 0.5]} />
          <meshStandardMaterial color="#ffffff" roughness={0.3} />
        </mesh>
      </group>
      <group position={[0.1, 0, 0]}>
        <mesh ref={rightWing} position={[0.8, 0, 0]}>
          <boxGeometry args={[1.6, 0.04, 0.5]} />
          <meshStandardMaterial color="#ffffff" roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

function BirdFlock() {
  const birds = [
    { offset: [-3, 7, 5] as [number, number, number], rx: 12, rz: 25, speed: 0.8, phase: 0 },
    { offset: [4, 8, -20] as [number, number, number], rx: 15, rz: 30, speed: 0.75, phase: 2 },
    { offset: [-5, 6, -50] as [number, number, number], rx: 18, rz: 35, speed: 0.85, phase: 4 },
    { offset: [3, 9, -90] as [number, number, number], rx: 20, rz: 40, speed: 0.7, phase: 6 },
    { offset: [-4, 8.5, -130] as [number, number, number], rx: 22, rz: 45, speed: 0.8, phase: 8 },
  ];

  return (
    <group>
      {birds.map((b, i) => (
        <SmoothBird key={i} {...b} />
      ))}
    </group>
  );
}

// ==========================================
// 7. DRIFTING SAKURA PETALS
// ==========================================
function DriftingSakuraPetals() {
  const count = 150;
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const { particles } = useMemo(() => {
    const p = [];
    for (let i = 0; i < count; i++) {
      p.push({
        x: (Math.random() - 0.5) * 40,
        y: Math.random() * 20 - 2,
        z: 15 - Math.random() * 220,
        speedY: 0.015 + Math.random() * 0.02,
        speedX: 0.01 + Math.random() * 0.015,
        rotSpeed: Math.random() * 0.04,
        scale: 0.2 + Math.random() * 0.2,
      });
    }
    return { particles: p };
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    const dummy = new THREE.Object3D();

    for (let i = 0; i < count; i++) {
      const pt = particles[i];
      pt.y -= pt.speedY;
      pt.x += Math.sin(time * 0.8 + i) * pt.speedX;
      pt.z += Math.cos(time * 0.6 + i) * 0.01;

      if (pt.y < -5) pt.y = 18;

      dummy.position.set(pt.x, pt.y, pt.z);
      dummy.rotation.set(time * pt.rotSpeed + i, time * pt.rotSpeed * 1.2, i);
      dummy.scale.set(pt.scale, pt.scale * 0.4, pt.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshStandardMaterial color="#ff758f" emissive="#ff4d6d" emissiveIntensity={0.5} roughness={0.4} />
    </instancedMesh>
  );
}

// ==========================================
// 8. CAMERA FLIGHT RIG
// ==========================================
function CameraFlightRig({ scrollValue }: { scrollValue: any }) {
  const { camera } = useThree();

  useFrame(() => {
    const progress = scrollValue.get();
    const currentZ = 16 - progress * 205; // Extended path
    const currentX = Math.sin(progress * Math.PI * 3.5) * 5.0;
    const currentY = 4.5 + Math.sin(progress * Math.PI * 2) * 1.5;

    camera.position.set(currentX, currentY, currentZ);

    const targetZ = currentZ - 30;
    const targetX = Math.sin((progress + 0.1) * Math.PI * 3.5) * 4.0;
    camera.lookAt(targetX * 0.3, currentY - 0.5, targetZ);
  });

  return null;
}

// ==========================================
// MAIN EXPORT: Canvas3D
// ==========================================
export function Canvas3D() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, { damping: 25, stiffness: 85 });

  if (!mounted) {
    return <div className="fixed inset-0 z-0 w-full h-full bg-[#070607]" />;
  }

  return (
    <div className="fixed inset-0 z-0 w-full h-full pointer-events-none bg-[#070607]">
      <Canvas 
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 4.5, 16], fov: 55 }}
      >
        {/* Soft immersive fog to blend distance */}
        <fog attach="fog" args={['#0e0a12', 30, 220]} />

        <PerspectiveCamera makeDefault position={[0, 4.5, 16]} fov={55} />
        <CameraFlightRig scrollValue={smoothScroll} />

        {/* Cinematic Lighting Setup */}
        <ambientLight intensity={1.2} color="#ffffff" />
        <hemisphereLight args={['#ffc872', '#1a0914', 1.0]} />
        <directionalLight position={[30, 40, -10]} intensity={2.5} color="#ffe082" />
        <directionalLight position={[-30, 20, -30]} intensity={1.5} color="#ff4d6d" />

        {/* 3D Village Elements */}
        <MountainPeaks />
        <VillageEnvironment />
        <VillageTrees />
        <BirdFlock />
        <DriftingSakuraPetals />
        
        {/* Grand Destination Temple at the end */}
        <AuthenticTemple position={[0, 0, -200]} rotation={[0, 0, 0]} scale={1.8} />
      </Canvas>
    </div>
  );
}
