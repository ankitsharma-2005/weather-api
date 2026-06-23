import React, { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const WeatherParticles = ({ weatherType = 'clear' }) => {
  const pointsRef = useRef();
  const lightningRef = useRef();
  const [flash, setFlash] = useState(0);

  const particleCount = weatherType.toLowerCase().includes('rain') || weatherType.toLowerCase().includes('storm') ? 5000 : 2000;
  
  // Generate random positions
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40; // x
      pos[i * 3 + 1] = (Math.random() - 0.5) * 40; // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20; // z
    }
    return pos;
  }, [particleCount, weatherType]); // Recreate if type changes enough to affect count

  // Determine material based on weather type
  const materialProps = useMemo(() => {
    const type = weatherType.toLowerCase();
    if (type.includes('rain') || type.includes('storm')) {
        return {
          color: '#80BFFF',
          size: 0.15,
          transparent: true,
          opacity: 0.6,
          blending: THREE.AdditiveBlending,
        };
    } else if (type.includes('snow')) {
        return {
          color: '#FFFFFF',
          size: 0.2,
          transparent: true,
          opacity: 0.8,
        };
    } else {
        // Golden glowing particles for sunny/clear
        return {
          color: '#FFD700',
          size: 0.08,
          transparent: true,
          opacity: 0.5,
          blending: THREE.AdditiveBlending,
        };
    }
  }, [weatherType]);

  const isStorm = weatherType.toLowerCase().includes('storm') || weatherType.toLowerCase().includes('thunder');

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      const positionsArray = pointsRef.current.geometry.attributes.position.array;
      const type = weatherType.toLowerCase();
      
      for (let i = 0; i < particleCount; i++) {
        let y = positionsArray[i * 3 + 1];
        
        // Animation logic
        if (type.includes('rain') || type.includes('storm')) {
          y -= 0.4; // Fast fall
          if (y < -20) y = 20;
        } else if (type.includes('snow')) {
          y -= 0.05; // Slow fall
          positionsArray[i * 3] += Math.sin(clock.elapsedTime + i) * 0.01; // Drift x
          if (y < -20) y = 20;
        } else {
          // Floating ambient particles for clear weather
          y += Math.sin(clock.elapsedTime * 0.5 + i) * 0.005;
        }
        
        positionsArray[i * 3 + 1] = y;
      }
      
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }

    if (isStorm && lightningRef.current) {
        // Random lightning flashes
        if (Math.random() > 0.98) {
            lightningRef.current.intensity = 5 + Math.random() * 10;
        } else {
            lightningRef.current.intensity = THREE.MathUtils.lerp(lightningRef.current.intensity, 0, 0.2);
        }
    }
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial {...materialProps} sizeAttenuation={true} depthWrite={false} />
      </points>

      {isStorm && (
          <pointLight 
            ref={lightningRef} 
            color="#aaddff" 
            intensity={0} 
            distance={50} 
            position={[0, 10, 0]} 
          />
      )}
    </group>
  );
};
