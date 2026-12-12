import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { useRef, useMemo } from "react";

// Floating geometric shapes
const GeometricShape = ({ position, rotation, scale, color, opacity, shapeType, index }) => {
  const meshRef = useRef();
  const geometry = useMemo(() => {
    switch (shapeType) {
      case "torus":
        return <torusGeometry args={[0.8, 0.3, 16, 100]} />;
      case "octahedron":
        return <octahedronGeometry args={[1, 0]} />;
      case "icosahedron":
        return <icosahedronGeometry args={[1, 0]} />;
      case "box":
        return <boxGeometry args={[1, 1, 1]} />;
      default:
        return <sphereGeometry args={[1, 32, 32]} />;
    }
  }, [shapeType]);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * rotation.x;
      meshRef.current.rotation.y += delta * rotation.y;
      meshRef.current.rotation.z += delta * rotation.z;
      // Subtle floating motion
      meshRef.current.position.y = position.y + Math.sin(state.clock.getElapsedTime() * 0.5 + index) * 0.3;
      meshRef.current.position.x = position.x + Math.cos(state.clock.getElapsedTime() * 0.3 + index) * 0.2;
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      scale={scale}
      castShadow
      receiveShadow
    >
      {geometry}
      <meshPhysicalMaterial
        color={color}
        opacity={opacity}
        transparent
        transmission={0.3}
        roughness={0.1}
        metalness={0.2}
        clearcoat={1}
        clearcoatRoughness={0.1}
        ior={1.5}
      />
    </mesh>
  );
};

// Particle field
const ParticleField = ({ count = 500 }) => {
  const pointsRef = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      const radius = 15 + Math.random() * 20;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
      arr[i + 2] = radius * Math.cos(phi);
    }
    return arr;
  }, [count]);

  const colors = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      const choice = Math.random();
      if (choice < 0.4) {
        // Primary teal
        arr[i] = 0.13;
        arr[i + 1] = 0.7;
        arr[i + 2] = 0.65;
      } else if (choice < 0.7) {
        // Highlight gold
        arr[i] = 0.96;
        arr[i + 1] = 0.65;
        arr[i + 2] = 0.14;
      } else {
        // White
        arr[i] = 1;
        arr[i + 1] = 1;
        arr[i + 2] = 1;
      }
    }
    return arr;
  }, [count]);

  const sizes = useMemo(() => {
    const arr = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      arr[i] = 0.5 + Math.random() * 2;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.0001;
      pointsRef.current.rotation.x += 0.00005;
      const positions = pointsRef.current.geometry.attributes.position.array;
      const time = state.clock.getElapsedTime();
      for (let i = 0; i < count * 3; i += 3) {
        positions[i + 1] += Math.sin(time + i) * 0.001;
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={1}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
        blending={2} // AdditiveBlending
      />
    </points>
  );
};

// Gradient sphere backdrop (simple colored sphere, no canvas texture)
const GradientSphere = () => {
  const sphereRef = useRef();
  useFrame((state) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.y += 0.0002;
      sphereRef.current.rotation.x += 0.0001;
    }
  });

  return (
    <mesh ref={sphereRef} position={[0, 0, -10]} scale={25}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshBasicMaterial
        color="#0a1016"
        side={2} // BackSide
        transparent
        opacity={0.15}
      />
    </mesh>
  );
};

export const Hero3DScene = () => {
  const shapes = useMemo(() => [
    { position: [-4, 2, -3], rotation: { x: 0.003, y: 0.005, z: 0.002 }, scale: 1.5, color: "#20b2a6", opacity: 0.15, shapeType: "torus", index: 0 },
    { position: [4, -1, -4], rotation: { x: 0.004, y: 0.002, z: 0.005 }, scale: 1.2, color: "#f5a623", opacity: 0.12, shapeType: "octahedron", index: 1 },
    { position: [-3, -3, -5], rotation: { x: 0.002, y: 0.004, z: 0.003 }, scale: 1, color: "#20b2a6", opacity: 0.1, shapeType: "icosahedron", index: 2 },
    { position: [5, 3, -6], rotation: { x: 0.005, y: 0.001, z: 0.004 }, scale: 0.8, color: "#f5a623", opacity: 0.1, shapeType: "box", index: 3 },
    { position: [0, 4, -4], rotation: { x: 0.001, y: 0.003, z: 0.002 }, scale: 1.8, color: "#20b2a6", opacity: 0.08, shapeType: "sphere", index: 4 },
    { position: [-6, 0, -7], rotation: { x: 0.003, y: 0.004, z: 0.001 }, scale: 1.3, color: "#f5a623", opacity: 0.08, shapeType: "torus", index: 5 },
  ], []);

  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 50 }}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
        style={{ touchAction: "none" }}
      >
        <color attach="background" args={["#030507"]} />
        <fog attach="fog" args={["#030507", 5, 35]} />

        {/* Ambient lighting */}
        <ambientLight intensity={0.4} color="#ffffff" />
        <directionalLight position={[10, 10, 5]} intensity={0.8} color="#20b2a6" />
        <directionalLight position={[-10, -5, 5]} intensity={0.5} color="#f5a623" />
        <pointLight position={[0, 5, 5]} intensity={0.3} color="#20b2a6" distance={30} decay={2} />
        <pointLight position={[0, -5, 5]} intensity={0.2} color="#f5a623" distance={30} decay={2} />

        {/* Background gradient sphere */}
        <GradientSphere />

        {/* Particle field */}
        <ParticleField count={800} />

        {/* Floating geometric shapes */}
        {shapes.map((shape, i) => (
          <GeometricShape key={i} {...shape} />
        ))}

        {/* Stars for depth */}
        <Stars radius={50} depth={100} count={2000} factor={4} saturation={0.5} opacity={0.3} color="#20b2a6" />

        {/* Subtle orbit controls for desktop */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={true}
          autoRotate={true}
          autoRotateSpeed={0.2}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
    </div>
  );
};

// Fallback for reduced motion / low-end devices
export const Hero3DFallback = () => (
  <div className="absolute inset-0 -z-10" aria-hidden="true">
    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-highlight/5" />
    <div className="absolute inset-0 opacity-30" style={{
      backgroundImage: `
        radial-gradient(ellipse at 20% 20%, #20b2a6 0%, transparent 50%),
        radial-gradient(ellipse at 80% 80%, #f5a623 0%, transparent 50%),
        radial-gradient(ellipse at 50% 50%, #20b2a6 0%, transparent 70%)
      `
    }} />
  </div>
);