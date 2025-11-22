import { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useNavigate } from 'react-router-dom';
import EarthScene from './components/EarthScene';
import StarField from './components/StarField';
import FadeOverlay from './components/FadeOverlay';

function Loader() {
  return (
    <Html center>
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-white text-lg font-light">Loading Your Experience</p>
      </div>
    </Html>
  );
}

function CameraRig({ progress, earth, onInsideChange }) {
  const { camera } = useThree();
  const insideRef = useRef(false);
  useFrame(() => {
    if (!earth) return;
    const center = earth.center;
    const radius = earth.radius;
    const dir = new THREE.Vector3(8, 24, 15).normalize();
    const start = radius * 2.0;
    const end = radius * 0.5;
    const dist = start - progress * (start - end);
    const target = new THREE.Vector3().copy(center).add(dir.clone().multiplyScalar(dist));
    camera.position.lerp(target, 0.1);
    camera.lookAt(center.x, center.y, center.z);
    const inside = camera.position.distanceTo(center) <= radius;
    if (inside !== insideRef.current) {
      insideRef.current = inside;
      if (onInsideChange) onInsideChange(inside);
    }
  });
  return null;
}

function CameraRig({ progress, earth, onInsideChange }) {
  const { camera } = useThree();
  const insideRef = useRef(false);
  useFrame(() => {
    if (!earth) return;
    const center = earth.center;
    const radius = earth.radius;
    const dir = new THREE.Vector3(8, 24, 15).normalize();
    const start = radius * 2.0;
    const end = radius; // reach the surface at the end of 2nd scroll
    const dist = start - progress * (start - end);
    const target = new THREE.Vector3().copy(center).add(dir.clone().multiplyScalar(dist));
    camera.position.lerp(target, 0.1);
    camera.lookAt(center.x, center.y, center.z);
    const inside = camera.position.distanceTo(center) <= radius * 0.995; // tiny epsilon
    if (inside !== insideRef.current) {
      insideRef.current = inside;
      if (onInsideChange) onInsideChange(inside);
    }
  });
  return null;
}

function App() {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0); // 0..1 across first 2 screens
  const [screenProgress, setScreenProgress] = useState(0); // 0..3 screens
  const [earth, setEarth] = useState(null);
  const [inAtmosphere, setInAtmosphere] = useState(false);
  const [overlayVisible, setOverlayVisible] = useState(false);
  const triggeredRef = useRef(false);
  const enteredFogRef = useRef(false);
  const holdTimerRef = useRef(null);

  useEffect(() => {
    function onScroll() {
      const el = sectionRef.current;
      if (!el) return;
      const start = el.offsetTop;
      const y = window.scrollY - start; // px scrolled into section
      const sp = Math.min(Math.max(y / window.innerHeight, 0), 3);
      setScreenProgress(sp);
      const tp = Math.min(Math.max(sp / 2, 0), 1);
      setProgress(tp);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Show fog after the 2nd screen
  useEffect(() => {
    if (triggeredRef.current) return;
    const show = (screenProgress >= 2 && screenProgress < 3) || inAtmosphere;
    setOverlayVisible(show);
    if (show && !enteredFogRef.current) enteredFogRef.current = true;
  }, [inAtmosphere, screenProgress]);

  // Also trigger fog when scroll progress finishes 2nd screen
  useEffect(() => {
    if (triggeredRef.current) return;
    if ((progress >= 1) && screenProgress >= 2 && !enteredFogRef.current) {
      enteredFogRef.current = true;
      setOverlayVisible(true);
    }
  }, [progress, screenProgress]);

  // Start redirect sequence when fog actually becomes visible
  useEffect(() => {
    if (overlayVisible && !triggeredRef.current) {
      triggeredRef.current = true;
      holdTimerRef.current = setTimeout(() => {
        navigate('/home'); // Redirect to home after fog
      }, 1000); // Show fog for 1 second only
    }
  }, [overlayVisible, navigate]);

  // Fallback: if user reaches the end of the 3rd screen but fog didn't start, still redirect
  useEffect(() => {
    if (screenProgress >= 2.95 && !triggeredRef.current) {
      triggeredRef.current = true;
      setOverlayVisible(true);
      holdTimerRef.current = setTimeout(() => {
        navigate('/home'); // Redirect to home after fog
      }, 1000); // Show fog for 1 second only
    }
  }, [screenProgress, navigate]);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    };
  }, []);

  return (
    <div className="w-full">
      <div ref={sectionRef} className="relative" style={{ height: '400vh' }}>
        <div className="sticky top-0 h-screen overflow-hidden bg-gradient-to-b from-black via-blue-950 to-black">
          <Canvas camera={{ position: [8, 24, 15], fov: 45 }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
            <Suspense fallback={<Loader />}>
              <StarField count={5000} />
              <EarthScene onReady={setEarth} />
              <CameraRig progress={progress} earth={earth} onInsideChange={setInAtmosphere} />
            </Suspense>
          </Canvas>
          {/* Overlay Content */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/50 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute top-12 left-0 right-0 text-center z-10">
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 animate-fade-in">
                Welcome to <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Beyond Smiles</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mt-4 animate-fade-in-delay">Your Journey to Perfect Dental Care</p>
            </div>
            <div className="absolute bottom-12 left-0 right-0 text-center z-10 pointer-events-auto">
              <p className="mt-6 text-gray-400 text-sm animate-pulse">↓ Scroll to discover more</p>
            </div>
          </div>
          {/* Fog overlay */}
          <FadeOverlay visible={overlayVisible} />
          <style>{`
            @keyframes fade-in {
              from { opacity: 0; transform: translateY(-20px); }
              to { opacity: 1; transform: translateY(0); }
            }
            .animate-fade-in { animation: fade-in 1s ease-out forwards; }
            .animate-fade-in-delay { opacity: 0; animation: fade-in 1s ease-out 0.5s forwards; }
          `}</style>
        </div>
      </div>
    </div>
  );
}

export default App;
