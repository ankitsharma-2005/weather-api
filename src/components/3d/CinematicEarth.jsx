import React, { useRef, useLayoutEffect, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Sphere, useTexture, Stars, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const EarthModel = ({ earthRef, glowRef, p }) => {
  // Load high-res textures including night lights
  const [colorMap, normalMap, specularMap, cloudsMap, nightMap] = useTexture([
    '/textures/earth-blue-marble.jpg',
    '/textures/earth-topology.png',
    '/textures/earth-water.png',
    '/textures/earth-clouds.png',
    '/textures/earth-night.jpg'
  ]);

  const cloudsRef = useRef();

  useFrame(({ clock }) => {
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = clock.getElapsedTime() * 0.02; // Clouds rotate slightly faster
    }
  });

  return (
    <group ref={earthRef}>
      {/* Base Earth */}
      <Sphere args={[2, 64, 64]}>
        <meshPhongMaterial
          map={colorMap}
          normalMap={normalMap}
          specularMap={specularMap}
          shininess={15}
          specular={new THREE.Color('#333333')}
        />
      </Sphere>

      {/* Night Lights - Fade in between 25% and 50% */}
      <Sphere args={[2.005, 64, 64]}>
        <meshBasicMaterial
          map={nightMap}
          blending={THREE.AdditiveBlending}
          transparent={true}
          opacity={Math.max(0, Math.min(1, (p - 0.25) * 4))}
          depthWrite={false}
        />
      </Sphere>

      {/* Cloud Layer */}
      <Sphere args={[2.02, 64, 64]} ref={cloudsRef}>
        <meshPhongMaterial
          map={cloudsMap}
          transparent={true}
          opacity={0.4}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </Sphere>

      {/* Atmospheric Edge Glow (animated by scroll) */}
      <Sphere args={[2.15, 64, 64]} ref={glowRef}>
        <meshBasicMaterial
          color="#00E5FF"
          transparent={true}
          opacity={0} // Controlled externally
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </Sphere>
    </group>
  );
};

export const CinematicEarth = ({ scrollProgress }) => {
  const earthGroupRef = useRef();
  const earthRef = useRef();
  const glowRef = useRef();
  const sunLightRef = useRef();
  const { camera } = useThree();
  const [controlsEnabled, setControlsEnabled] = useState(false);

  const sunMeshRef = useRef();

  useLayoutEffect(() => {
    if (!earthGroupRef.current || !camera || !sunLightRef.current) return;
    camera.position.set(0, 0, 8);
    earthGroupRef.current.position.set(4, 0, 0);
    sunLightRef.current.position.set(-15, 0, 5);
  }, [camera]);

  useFrame(({ clock }) => {
    const p = scrollProgress;

    // Enable controls only in the final section
    if (p > 0.85 && !controlsEnabled) {
      setControlsEnabled(true);
    } else if (p <= 0.85 && controlsEnabled) {
      setControlsEnabled(false);
    }

    if (earthGroupRef.current) {
      let targetX = 4;
      let targetY = 0;
      let targetZ = 0;

      // 0-25%: Right-aligned Earth, intense atmospheric edge glow.
      // 25-50%: Moves to center.
      if (p > 0.25 && p <= 0.5) {
        targetX = 4 - ((p - 0.25) / 0.25) * 4;
      } else if (p > 0.5) {
        targetX = 0;
      }

      if (!controlsEnabled) {
        earthGroupRef.current.position.x = THREE.MathUtils.lerp(earthGroupRef.current.position.x, targetX, 0.05);
      }

      // Camera zoom out at the end (75-100%)
      let targetCamZ = 8;
      if (p > 0.75) {
        targetCamZ = 8 + ((p - 0.75) / 0.25) * 6; // Zoom out to Z=14
      }
      if (!controlsEnabled) {
        camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.05);
      }

      // Scroll-linked rotation
      if (earthRef.current && !controlsEnabled) {
        // Base slow rotation + scroll progress rotation
        earthRef.current.rotation.y = clock.getElapsedTime() * 0.05 + p * Math.PI * 2;
        earthRef.current.rotation.z = 0.1; // Slight tilt
      }
    }

    if (sunLightRef.current) {
      // Sun travels from left to right across the globe
      let targetSunX = -15;
      let targetSunIntensity = 1.0;

      if (p > 0.1) {
        targetSunX = -15 + (p * 30); // Move across X
        targetSunIntensity = 1.0 + (p * 1.5); // Gets brighter
      }

      sunLightRef.current.position.x = THREE.MathUtils.lerp(sunLightRef.current.position.x, targetSunX, 0.05);
      sunLightRef.current.intensity = THREE.MathUtils.lerp(sunLightRef.current.intensity, targetSunIntensity, 0.05);

      if (sunMeshRef.current) {
        sunMeshRef.current.position.copy(sunLightRef.current.position);
      }
    }

    if (glowRef.current) {
      // Intense glow early on, fading as it centers
      let targetOpacity = 0;
      if (p < 0.25) {
        targetOpacity = 0.3 + (p * 0.4);
      } else {
        targetOpacity = Math.max(0.1, 0.4 - (p * 0.3));
      }
      glowRef.current.material.opacity = THREE.MathUtils.lerp(glowRef.current.material.opacity, targetOpacity, 0.05);
    }
  });

  return (
    <>
      <ambientLight intensity={0.05} />
      <directionalLight
        ref={sunLightRef}
        color="#ffffff"
        intensity={1.0}
        position={[-15, 0, 5]}
      />



      {/* Subtle fill light */}
      <pointLight position={[10, -10, -10]} intensity={0.2} color="#00E5FF" />

      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={0.5} />

      <group ref={earthGroupRef}>
        <React.Suspense fallback={null}>
          <EarthModel earthRef={earthRef} glowRef={glowRef} p={scrollProgress} />
          {/* We'll render GlobalNetwork inside Earth Group so it rotates with it */}
          {scrollProgress > 0.4 && <GlobalNetwork scrollProgress={scrollProgress} />}
        </React.Suspense>
      </group>

      <OrbitControls
        enabled={controlsEnabled}
        enableZoom={true}
        enablePan={false}
        maxPolarAngle={Math.PI / 1.5}
        minPolarAngle={Math.PI / 3}
      />
    </>
  );
};

// Moving GlobalNetwork into the same file for simplicity or importing it.
// I will build a simple GlobalNetwork component here.
const GlobalNetwork = ({ scrollProgress }) => {
  // Reveal major cities (glowing spheres) and connecting arcs based on scroll progress (50-75%)
  const cities = [
    { name: 'New York', lat: 40.7128, lon: -74.0060 },
    { name: 'London', lat: 51.5074, lon: -0.1278 },
    { name: 'Tokyo', lat: 35.6762, lon: 139.6503 },
    { name: 'Sydney', lat: -33.8688, lon: 151.2093 },
    { name: 'Mumbai', lat: 19.0760, lon: 72.8777 },
  ];

  const latLongToVector3 = (lat, lon, radius) => {
    var phi = (90 - lat) * (Math.PI / 180);
    var theta = (lon + 180) * (Math.PI / 180);
    var x = -(radius * Math.sin(phi) * Math.cos(theta));
    var z = (radius * Math.sin(phi) * Math.sin(theta));
    var y = (radius * Math.cos(phi));
    return new THREE.Vector3(x, y, z);
  };

  const p = Math.max(0, Math.min(1, (scrollProgress - 0.4) * 3)); // 0 at 40%, 1 at 73%

  return (
    <group>
      {cities.map((city, i) => {
        const pos = latLongToVector3(city.lat, city.lon, 2.01);
        return (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.03 * p, 16, 16]} />
            <meshBasicMaterial color="#00E5FF" transparent opacity={p} />
          </mesh>
        );
      })}
    </group>
  );
};
