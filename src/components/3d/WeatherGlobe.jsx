import React, { useRef } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Stars, Sphere } from '@react-three/drei';
import * as THREE from 'three';

const Earth = () => {
  const earthRef = useRef();

  useFrame(({ clock }) => {
    if (earthRef.current) {
      earthRef.current.rotation.y = clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <group ref={earthRef}>
      {/* Earth Sphere */}
      <Sphere args={[2, 64, 64]}>
        <meshPhongMaterial
          color="#0F172A"
          emissive="#00E5FF"
          emissiveIntensity={0.1}
          wireframe={true}
          transparent={true}
          opacity={0.3}
        />
      </Sphere>

      {/* Core Glow */}
      <Sphere args={[1.9, 32, 32]}>
        <meshBasicMaterial color="#020617" />
      </Sphere>

      {/* Atmosphere Glow */}
      <Sphere args={[2.1, 32, 32]}>
        <meshPhongMaterial
          color="#00E5FF"
          transparent={true}
          opacity={0.1}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </Sphere>
    </group>
  );
};

const WeatherGlobe = () => {
  return (
    <div className="w-full h-[400px] md:h-[500px] relative glass-card overflow-hidden mt-8">
      <div className="absolute inset-0 z-10 pointer-events-none shadow-[inset_0_0_100px_rgba(2,6,23,1)]"></div>
      
      {/* Overlay Text */}
      <div className="absolute top-6 left-6 z-20 pointer-events-none">
        <h3 className="text-xl font-bold text-white tracking-wide">Global Weather Matrix</h3>
        <p className="text-xs text-electric-cyan tracking-widest uppercase mt-1">Live Satellite Feed</p>
      </div>

      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00E5FF" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7C3AED" />
        
        <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
        
        <Earth />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
};

export default WeatherGlobe;
