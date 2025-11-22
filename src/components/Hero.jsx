import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import ToothJourney from "./ToothJourney";

// Background slides & feature labels (dental tourism focused for Pune)
const slides = [
  {
    image:
      "/hero1.png",
    feature: "World-class dental implants",
    color: "#7dd3c0",
  },
  {
    image:
      "/hero2.png",
    feature: "Cosmetic dentistry & smile makeovers",
    color: "#ffd97d",
  },
  {
    image:
      "/hero3.png",
    feature: "Concierge travel & patient coordination",
    color: "#c5b3ff",
  },
  {
    image:
      "/hero4.png",
    feature: "Transparent pricing & aftercare",
    color: "#7ce4a9",

  }
];

// SVG path definitions (wavy lines)
const PATHS = [
  "M0 150 C 300 145, 300 55, 460 120 C 640 170, 760 55, 900 90 C 1040 140, 1200 70, 1000 110",
  "M0 90 C 140 140, 300 40, 460 110 C 640 180, 760 40, 900 90 C 1040 140, 1180 60, 1190 110",
  "M0 120 C 200 40, 360 180, 540 80 C 720 0, 880 160, 950 100 C 1100 40, 1260 180, 1200 120",
  "M0 135 C 180 80, 340 190, 520 105 C 700 50, 860 190, 1020 125 C 1140 90, 1300 190, 1180 140",
];

const COLORS = ["#45d6c3", "#ffc857", "#b59bff", "#7ce4a9"];
const INITIAL_PROGRESS = 0.29;
const VIEWBOX_WIDTH = 1090;
const VIEWBOX_HEIGHT = 200;
const TARGET_PROGRESS = [0.78, 0.7, 0.65, 0.65];
const TARGET_PROGRESS_MOBILE = [0.55, 0.5, 0.48, 0.48];

// Per-wave card content tailored to dental tourism
const WAVE_DATA = [
  { image: slides[0].image, feature: "Advanced implantology at Pune's top clinics", color: COLORS[0] },
  { image: slides[1].image, feature: "Smile makeovers & veneers by accredited specialists", color: COLORS[1] },
  { image: slides[2].image, feature: "Full concierge: flights, transfers, hotels & translators", color: COLORS[2] },
  { image: slides[3].image, feature: "Recovery tours: Shaniwar Wada, Aga Khan Palace & guided rest", color: COLORS[3] },
];

const Hero = () => {
  const [index, setIndex] = useState(0);
  const containerRef = useRef(null);
  const pathRefs = useRef([]);
  const headRefs = useRef([]);
  const animRefs = useRef([]);
  const revertTimerRef = useRef(null);
  const cardRef = useRef(null);
  const wavesRef = useRef(null);
  const svgRef = useRef(null);

  const [activeWave, setActiveWave] = useState(null);
  const [cardPos, setCardPos] = useState({ x: 0, y: 0 });
  const [isCardVisible, setIsCardVisible] = useState(false);
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [isHeadHovered, setIsHeadHovered] = useState(false);
  const switchingRef = useRef(false);
  const [flipLeft, setFlipLeft] = useState(false);

  // Auto-advance slides
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Initialize lines at a fixed progress and place heads
  useEffect(() => {
    if (!containerRef.current) return;
    PATHS.forEach((_, i) => {
      const pathEl = pathRefs.current[i];
      const headEl = headRefs.current[i];
      if (!pathEl || !headEl) return;
      const length = pathEl.getTotalLength();
      gsap.set(pathEl, {
        strokeDasharray: length,
        strokeDashoffset: length * (1 - INITIAL_PROGRESS),
        opacity: 0.6,
      });
      const pt = pathEl.getPointAtLength(length * INITIAL_PROGRESS);
      gsap.set(headEl, { x: pt.x, y: pt.y, opacity: 1 });
    });

    return () => {
      animRefs.current.forEach((t) => t && t.kill && t.kill());
      if (revertTimerRef.current) clearTimeout(revertTimerRef.current);
    };
  }, []);

  // Helper to hide card
  const hideCard = () => {
    setIsCardVisible(false);
  };

  // Helpers
  const moveWaveTo = (
    i,
    targetProgress,
    { duration = 1.6, ease = "sine.inOut", onComplete } = {}
  ) => {
    const pathEl = pathRefs.current[i];
    const headEl = headRefs.current[i];
    if (!pathEl || !headEl) return;
    const length = pathEl.getTotalLength();
    if (animRefs.current[i]) animRefs.current[i].kill();
    animRefs.current[i] = gsap.to(pathEl, {
      strokeDashoffset: length * (1 - targetProgress),
      duration,
      ease,
      onUpdate: () => {
        const progress =
          1 - gsap.getProperty(pathEl, "strokeDashoffset") / length;
        const pt = pathEl.getPointAtLength(length * progress);
        gsap.set(headEl, { x: pt.x, y: pt.y });
      },
      onComplete,
    });
  };

  // Find the max progress that keeps the head within right bound of the viewBox
  const maxProgressWithinRightBound = (i, margin = 24) => {
    const pathEl = pathRefs.current[i];
    if (!pathEl) return 0.92;
    const length = pathEl.getTotalLength();
    const boundX = VIEWBOX_WIDTH - margin;
    let lo = 0,
      hi = length;
    for (let k = 0; k < 18; k++) {
      const mid = (lo + hi) / 2;
      const pt = pathEl.getPointAtLength(mid);
      if (pt.x <= boundX) lo = mid;
      else hi = mid;
    }
    const progress = lo / length;
    return Math.max(progress, INITIAL_PROGRESS);
  };

  // Collapse any other waves to their initial state quickly
  const collapseOthers = (keepIndex) => {
    PATHS.forEach((_, j) => {
      if (j === keepIndex) return;
      const p = pathRefs.current[j];
      const h = headRefs.current[j];
      if (!p || !h) return;
      const length = p.getTotalLength();
      if (animRefs.current[j]) animRefs.current[j].kill();
      gsap.to(p, {
        strokeDashoffset: length * (1 - INITIAL_PROGRESS),
        duration: 0.3,
        ease: "power1.out",
        onUpdate: () => {
          const prog = 1 - gsap.getProperty(p, "strokeDashoffset") / length;
          const pt = p.getPointAtLength(length * prog);
          gsap.set(h, { x: pt.x, y: pt.y });
        },
      });
    });
  };

  const showCardAt = (i) => {
    if (!wavesRef.current || !svgRef.current || !pathRefs.current[i]) return;
    const svgRect = svgRef.current.getBoundingClientRect();
    const pathEl = pathRefs.current[i];
    const length = pathEl.getTotalLength();
    const sd = parseFloat(gsap.getProperty(pathEl, "strokeDashoffset")) || 0;
    const prog = 1 - sd / length;
    const pt = pathEl.getPointAtLength(length * prog);
    const cx = (pt.x / VIEWBOX_WIDTH) * svgRect.width;
    const cy = (pt.y / VIEWBOX_HEIGHT) * svgRect.height;
    
    setCardPos({ x: cx, y: cy });
    setActiveWave(i);
    setIsCardVisible(true);
  };

  // After card mounts, nudge position to keep it on-screen
  useEffect(() => {
    if (!isCardVisible || activeWave === null) return;
    
    const handleResize = () => {
      if (
        !wavesRef.current ||
        !svgRef.current ||
        !pathRefs.current[activeWave] ||
        !cardRef.current
      ) return;

      const layerRect = wavesRef.current.getBoundingClientRect();
      const svgRect = svgRef.current.getBoundingClientRect();
      const pathEl = pathRefs.current[activeWave];
      const length = pathEl.getTotalLength();
      const sd = parseFloat(gsap.getProperty(pathEl, "strokeDashoffset")) || 0;
      const prog = 1 - sd / length;
      const pt = pathEl.getPointAtLength(length * prog);
      const cx = (pt.x / VIEWBOX_WIDTH) * svgRect.width;
      const cy = (pt.y / VIEWBOX_HEIGHT) * svgRect.height;
      const cardRect = cardRef.current.getBoundingClientRect();
      const margin = 12;
      
      const wouldOverflowRight = cx + cardRect.width + margin > layerRect.width;
      const canFlipLeft = cx - cardRect.width >= margin;
      setFlipLeft(wouldOverflowRight && canFlipLeft);
      
      setCardPos({ x: cx, y: cy });
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [isCardVisible, activeWave]);

  const scheduleRevert = (i, delay = 3000) => {
    if (revertTimerRef.current) clearTimeout(revertTimerRef.current);
    revertTimerRef.current = setTimeout(() => {
      if (!isCardHovered && !isHeadHovered) {
        hideCard();
        moveWaveTo(i, INITIAL_PROGRESS, { duration: 1.2, ease: "power2.out" });
      }
    }, delay);
  };

  const handleActivate = (i) => {
    const isMobile = window.innerWidth < 768;
    const maxP = maxProgressWithinRightBound(i, isMobile ? 40 : 28);
    const minP = Math.max(0.56, INITIAL_PROGRESS + 0.08);
    const progressArray = isMobile ? TARGET_PROGRESS_MOBILE : TARGET_PROGRESS;
    const desired = progressArray[i % progressArray.length] ?? (isMobile ? 0.5 : 0.8);
    const target = Math.max(minP, Math.min(maxP, desired));
    moveWaveTo(i, target, {
      duration: 1.8,
      ease: "power2.inOut",
      onComplete: () => {
        showCardAt(i);
        scheduleRevert(i, 3000);
        switchingRef.current = false;
      },
    });
  };

  const handleHeadEnter = (i) => {
    setIsHeadHovered(true);
    if (revertTimerRef.current) clearTimeout(revertTimerRef.current);
    if (switchingRef.current) return;
    
    if (activeWave !== null && activeWave !== i) {
      switchingRef.current = true;
      const prev = activeWave;
      setActiveWave(i);
      if (animRefs.current[prev]) animRefs.current[prev].kill();
      hideCard();
      moveWaveTo(prev, INITIAL_PROGRESS, {
        duration: 0.5,
        ease: "power2.out",
        onComplete: () => {
          collapseOthers(i);
          handleActivate(i);
        },
      });
    } else if (activeWave !== i) {
      setActiveWave(i);
      collapseOthers(i);
      handleActivate(i);
    } else {
      if (revertTimerRef.current) clearTimeout(revertTimerRef.current);
    }
  };

  const handleHeadLeave = (i) => {
    setIsHeadHovered(false);
    if (activeWave === i) scheduleRevert(i, 1500);
  };

  return (
    <div
      ref={containerRef}
      className="relative h-screen min-h-[600px] bg-gray-900 text-white overflow-hidden select-none"
    >
      {/* Background image crossfade */}
      <AnimatePresence>
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          style={{
            backgroundImage: `url(${slides[index].image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-[#041f1c]/30 pointer-events-none z-0" />

      {/* Content */}
      <div className="relative z-30 flex flex-col md:flex-row justify-between items-center h-full px-4 sm:px-6 md:px-12 lg:px-24 pointer-events-none">
        {/* Left side content */}
        <div className="md:w-1/2 lg:w-2/5">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.05] tracking-tight max-w-3xl"
          >
            Beyond Smiles — <span className="text-emerald-300">Expert clinical care</span> with seamless travel
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 sm:mt-6 text-base sm:text-md md:text-xl lg:text-lg text-white/90 max-w-xl"
          >
            Affordable, high-quality dental treatments for international patients. Implants, veneers and full‑mouth rehabilitation with personalized concierge packages based in Pune — clinical excellence, clear pricing and guided recovery at Beyond Smiles.
          </motion.p>

          {/* Call to action */}
          <div className="mt-6 sm:mt-8 lg:mt-10 pointer-events-auto">
            <motion.a
              href="tel:9373619006"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="inline-flex items-center justify-center gap-3 px-5 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-lg transition-all duration-300"
            >
              Book Consultation
            </motion.a>
          </div>
        </div>
        
       
      </div>

      {/* Progressive Wavy Lines Layer */}
      <div
        ref={wavesRef}
        className="pointer-events-auto absolute bottom-0 left-0 right-0 h-40 sm:h-48 md:h-56 lg:h-64 z-20"
      >
        <svg
          ref={svgRef}
          className="w-full h-full"
          viewBox="0 0 1080 200"
          preserveAspectRatio="none"
        >
          {PATHS.map((d, i) => (
            <g key={i}>
              <path
                ref={(el) => (pathRefs.current[i] = el)}
                d={d}
                fill="none"
                strokeWidth={2}
                strokeLinecap="round"
                stroke={COLORS[i % COLORS.length]}
                filter="url(#wave-shadow)"
                style={{ opacity: 1, pointerEvents: "none" }}
              />
              <g
                ref={(el) => (headRefs.current[i] = el)}
                onMouseEnter={() => handleHeadEnter(i)}
                onMouseLeave={() => handleHeadLeave(i)}
                onClick={() => handleHeadEnter(i)}
                onTouchStart={() => handleHeadEnter(i)}
                style={{ pointerEvents: "auto", cursor: "pointer" }}
              >
                <motion.circle
                  r={11}
                  fill={COLORS[i % COLORS.length]}
                  initial={{ scale: 0.9, opacity: 0.35 }}
                  animate={{ scale: [0.9, 1.6, 0.9], opacity: [0.45, 0, 0.45] }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <circle
                  r={5}
                  fill={COLORS[i % COLORS.length]}
                  filter="url(#glow)"
                />
              </g>
            </g>
          ))}
          <defs>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter
              id="wave-shadow"
              x="-10%"
              y="-10%"
              width="120%"
              height="120%"
            >
              <feOffset dy="2" />
              <feGaussianBlur stdDeviation="2" result="shadow" />
              <feFlood floodColor="#000000" floodOpacity="0.3" />
              <feComposite operator="in" in2="shadow" />
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
        </svg>
        
        {/* Image-Text Card */}
        <AnimatePresence>
          {isCardVisible && activeWave !== null && (
            <div
              className="absolute"
              style={{
                left: cardPos.x,
                bottom: cardPos.y,
                pointerEvents: "none",
              }}
            >
              <motion.div
                ref={cardRef}
                key="wave-card"
                className="pointer-events-auto rounded-xl overflow-hidden bg-white/10 backdrop-blur-lg border border-white/20 text-white shadow-xl"
                style={{
                  transformOrigin: flipLeft ? "right bottom" : "left bottom",
                  transform: flipLeft
                    ? "translate(-100%, -100%)"
                    : "translate(0, -100%)",
                }}
                initial={{ opacity: 0, y: 0, scaleY: 0.92, scaleX: 0.98 }}
                animate={{ opacity: 1, y: 0, scaleY: 1, scaleX: 1 }}
                exit={{ opacity: 0, y: 0, scaleY: 0.96, scaleX: 0.99 }}
                transition={{ duration: 0.25 }}
                onMouseEnter={() => {
                  setIsCardHovered(true);
                  if (revertTimerRef.current)
                    clearTimeout(revertTimerRef.current);
                }}
                onMouseLeave={() => {
                  setIsCardHovered(false);
                  if (activeWave !== null) scheduleRevert(activeWave, 1500);
                }}
              >
                <div className="flex flex-col w-32 sm:w-40 md:w-48 lg:w-56">
                  <div
                    className="w-full h-[140px] sm:h-[180px] md:h-[220px] lg:h-[280px] overflow-hidden ring-1 ring-white/20"
                    style={{ backgroundColor: "#000" }}
                  >
                    {WAVE_DATA[activeWave]?.image && (
                      <img
                        src={WAVE_DATA[activeWave].image}
                        alt="feature"
                        className="w-full h-full object-cover opacity-90"
                      />
                    )}
                  </div>
                  <div className="p-1.5 sm:p-2 md:p-3 pb-2 sm:pb-3 md:pb-4">
                    <div className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm tracking-wide">
                      <span className="font-medium leading-relaxed">
                        {WAVE_DATA[activeWave]?.feature || 'Featured Service'}
                      </span>
                    </div>
                  </div>
                </div>
                <div
                  className="h-1"
                  style={{
                    background: WAVE_DATA[activeWave]?.color || COLORS[0],
                  }}
                />
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Hero;