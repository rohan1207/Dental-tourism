import { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import EarthScene from './components/EarthScene';
import StarField from './components/StarField';

function Loader() {
  return (
    <Html center>
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-white text-lg font-light">Loading Earth...</p>
      </div>
    </Html>
  );
}


function FadeOverlay({ visible }) {
  return (
    <div
      className="fixed inset-0 z-50 pointer-events-none"
      style={{
        opacity: visible ? 1 : 0,
        transition: 'opacity 1s cubic-bezier(0.4,0,0.2,1)',
        background: 'radial-gradient(circle at 50% 60%, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.3) 60%, rgba(255,255,255,0) 100%)',
        backdropFilter: 'blur(24px)',
      }}
    />
  );
}

function MainHomePage() {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center bg-white">
      <nav className="w-full py-4 px-8 bg-blue-600 text-white font-bold text-xl">K Care - Navbar</nav>
      <section className="flex-1 flex flex-col items-center justify-center">
        <h1 className="text-5xl font-bold mb-4">Welcome to K Care</h1>
        <p className="text-lg text-gray-700 mb-8">Your Health, Our Mission</p>
        <button className="px-8 py-4 bg-blue-500 text-white rounded-full font-semibold shadow-lg">Explore Our Services</button>
      </section>
    </div>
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

function App() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0); // travel progress 0..1 over first 2 screens
  const [screenProgress, setScreenProgress] = useState(0); // 0..3 screens
  const [earth, setEarth] = useState(null);
  const [inAtmosphere, setInAtmosphere] = useState(false);

  useEffect(() => {
    function onScroll() {
      const el = sectionRef.current;
      if (!el) return;
      const start = el.offsetTop;
      const total = el.offsetHeight - window.innerHeight; // total scrollable px in section
      const y = window.scrollY - start; // px scrolled into section
      // Screen-based progress: how many viewport heights scrolled inside section (0..3)
      const sp = Math.min(Math.max(y / window.innerHeight, 0), 3);
      setScreenProgress(sp);
      // Camera travel uses first 2 screens only (0..2) mapped to 0..1
      const tp = Math.min(Math.max(sp / 3, 0), 1);
      setProgress(tp);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // When user scrolls past the scene (screenProgress >= 3) we should snap to top
  // and update the URL to root so the user lands on the home page at top.
  useEffect(() => {
    if (screenProgress >= 3) {
      // scroll to top of page so user sees homepage from top
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (e) {
        window.scrollTo(0, 0);
      }

      // update history/url without reloading (so path shows "/")
      try {
        window.history.replaceState({}, document.title, '/');
      } catch (e) {
        // ignore
      }
    }
  }, [screenProgress]);

  return (
    <div className="w-full">
      <div ref={sectionRef} className="relative" style={{ height: '300vh' }}>
        <div className="sticky top-0 h-screen overflow-hidden bg-gradient-to-b from-black via-blue-950 to-black">
          <Canvas
            camera={{ position: [8, 24, 15], fov: 45 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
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
                Welcome to <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Dental Tourism</span>
              </h1>
            </div>
            <div className="absolute bottom-12 left-0 right-0 text-center z-10 pointer-events-auto">
              <p className="mt-6 text-gray-400 text-sm animate-pulse">↓ Scroll to discover more</p>
            </div>
          </div>
          {/* Fog overlay for atmosphere entry: starts at end of 2nd screen, lasts for 1 screen */}
          <FadeOverlay visible={screenProgress >= 2 && screenProgress < 3} />
          <style>{`
            @keyframes fade-in {
              from { opacity: 0; transform: translateY(-20px); }
              to { opacity: 1; transform: translateY(0); }
            }
            .animate-fade-in { animation: fade-in 1.5s ease-out forwards; }
            .animate-fade-in-delay { opacity: 0; animation: fade-in 1.5s ease-out 0.5s forwards; }
          `}</style>
        </div>
      </div>
      <MainHomePage />
    </div>
  );
}

export default App;
