import { useRef, useEffect } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import * as THREE from 'three';

export default function EarthScene({ onReady = () => {} }) {
  const earthRef = useRef();
  const gltf = useLoader(GLTFLoader, '/planet_earth.glb');

  useEffect(() => {
    if (gltf.scene) {
      // Set initial rotation for top-angled view like in the image
      gltf.scene.rotation.x = 0.4; // Tilt forward more to see top
      gltf.scene.rotation.y = -0.8; // Rotate to show continents
      
      // Traverse and ensure materials are properly set
      gltf.scene.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
          if (child.material) {
            child.material.needsUpdate = true;
          }
        }
      });

      const scaleFactor = 4.5;
      const clone = gltf.scene.clone(true);
      clone.scale.setScalar(scaleFactor);
      const sphere = new THREE.Sphere();
      new THREE.Box3().setFromObject(clone).getBoundingSphere(sphere);
      onReady({ center: sphere.center.clone(), radius: sphere.radius });
    }
  }, [gltf]);

  // Smooth rotation animation
  useFrame((state) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += 0.003;
      // Subtle floating effect
      earthRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
    }
  });

  return (
    <>
      {/* Ambient lighting */}
      <ambientLight intensity={1.2} />
      
      {/* Main directional light (sun) */}
      <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
      
      {/* Fill lights */}
      <pointLight position={[-10, 0, -10]} intensity={0.5} />
      <pointLight position={[0, -10, 0]} intensity={0.3} />
      
      {/* Earth model */}
      <primitive 
        ref={earthRef} 
        object={gltf.scene} 
        scale={5.5}
      />
    </>
  );
}
