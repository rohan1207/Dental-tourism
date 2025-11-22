import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";

const STAGES = [
  {
    id: 0,
    label: "Pain Point",
    headline: "From a nagging ache to the first call for help.",
    detail:
      "A patient in London experiences recurring sensitivity. They discover Beyond Smiles and book a concierge call within minutes.",
    stat: "3 hrs",
    statLabel: "Response time",
    badge: "Urgent Care",
    icon: "/tooth1.png",
    accent: "#10b981",
  },
  {
    id: 1,
    label: "Travel Blueprint",
    headline: "Tickets, visas and hotel locked in 48 hours.",
    detail:
      "Our care navigators plan flights, airport pickup and a boutique stay near the clinic so the patient only packs a bag.",
    stat: "48 hrs",
    statLabel: "Full itinerary",
    badge: "Concierge",
    icon: "/tooth2.png",
    accent: "#34d399",
  },
  {
    id: 2,
    label: "Arrival",
    headline: "Warm welcome & same-day diagnostics in Pune.",
    detail:
      "Digital scans, smile design preview and a relaxed consult with our lead implantologist set the tone for the trip.",
    stat: "120 mins",
    statLabel: "Chair time",
    badge: "Precision",
    icon: "/tooth3.png",
    accent: "#6ee7b7",
  },
  {
    id: 3,
    label: "Treatment Day",
    headline: "Guided implant surgery with IV sedation & AR navigation.",
    detail:
      "Procedures are streamed to a private portal for family back home, while recovery lounges serve herbal infusions.",
    stat: "0 pain",
    statLabel: "Monitored comfort",
    badge: "Surgery",
    icon: "/tooth4.png",
    accent: "#2dd4bf",
  },
  {
    id: 4,
    label: "Recovery Ritual",
    headline: "City strolls, curated meals and mini wellness retreats.",
    detail:
      "Guides take the patient through Shaniwar Wada and riverside sunsets; physiotherapists ensure gentle jaw mobility.",
    stat: "4 days",
    statLabel: "Rest & explore",
    badge: "Care Club",
    icon: "/tooth5.png",
    accent: "#14b8a6",
  },
  {
    id: 5,
    label: "Return Home",
    headline: "Digital aftercare & smile check-ins across time zones.",
    detail:
      "We ship retainers, share 4K before/afters and schedule remote reviews so the transformation continues at home.",
    stat: "12 mos",
    statLabel: "Virtual follow-up",
    badge: "Aftercare",
    icon: "/tooth3.png",
    accent: "#0f766e",
  },
];

const orbitPath =
  "M50,230 C50,120 160,40 320,50 C480,60 610,150 610,250 C610,340 470,420 310,410 C150,400 50,310 50,230 Z";

export default function ToothJourney() {
  const [stage, setStage] = useState(0);
  const pathRef = useRef(null);
  const travelerRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setStage((prev) => (prev + 1) % STAGES.length);
    }, 4200);
    return () => clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    const path = pathRef.current;
    const traveler = travelerRef.current;
    if (!path || !traveler) return;

    const length = path.getTotalLength?.() ?? 0;
    if (!length) return;

    const t = stage / (STAGES.length - 1);
    const point = path.getPointAtLength(length * t);

    gsap.to(traveler, {
      x: point.x - 60,
      y: point.y - 60,
      rotate: Math.sin(stage) * 6,
      duration: 1.5,
      ease: "power3.inOut",
    });
  }, [stage]);

  return (
    <section className="relative overflow-hidden bg-[#041f1c] rounded-md">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/60 via-[#041f1c] to-[#03110d] rounded-md  " />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.22),_transparent_60%)]" />
      <div className="absolute inset-0 opacity-[0.12] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-8 py-24">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Narrative panel */}
          <div className="lg:w-1/2 space-y-6">
            <motion.div
              key={stage}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="space-y-6"
            >
              <span
                className="inline-flex items-center gap-2 px-3 py-1 text-xs uppercase tracking-[0.25em] rounded-full bg-emerald-500/10 text-white/80 border border-emerald-300/30"
              >
                Dental Tourism Journey
              </span>

              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-emerald-200/80">
                  {STAGES[stage].badge}
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-white leading-tight">
                  {STAGES[stage].headline}
                </h2>
              </div>

              <p className="text-lg text-white/80 leading-relaxed">
                {STAGES[stage].detail}
              </p>

              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-[160px] rounded-2xl bg-[#052720]/80 p-4 border border-emerald-500/10 shadow-[0_15px_40px_rgba(1,15,12,0.4)]">
                  <p className="text-xs uppercase tracking-[0.4em] text-emerald-100/70">
                    {STAGES[stage].statLabel}
                  </p>
                  <p className="text-4xl font-semibold text-white mt-2">
                    {STAGES[stage].stat}
                  </p>
                </div>
                <div className="flex-1 min-w-[160px] rounded-2xl bg-[#052720]/80 p-4 border border-emerald-500/10 shadow-[0_15px_40px_rgba(1,15,12,0.4)]">
                  <p className="text-xs uppercase tracking-[0.4em] text-emerald-100/70">
                    Stage
                  </p>
                  <p className="text-4xl font-semibold text-white mt-2">
                    {stage + 1} / {STAGES.length}
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="space-y-3">
              {STAGES.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 text-white/40 text-sm"
                >
                  <div
                    className={`h-[2px] flex-1 rounded-full ${
                      idx <= stage ? "bg-emerald-300" : "bg-white/10"
                    }`}
                  />
                  <span
                    className={`text-xs ${
                      idx === stage ? "text-emerald-100" : "text-white/40"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span
                    className={`w-28 truncate ${
                      idx === stage ? "text-white" : "text-white/40"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Orbit visual */}
          <div className="lg:w-1/2 relative">
            <div className="absolute -inset-10 bg-gradient-to-r from-emerald-500/20 via-emerald-400/10 to-transparent blur-3xl" />
            <div className="relative bg-[#06221b]/70 backdrop-blur-xl border border-emerald-500/20 rounded-[32px] p-6 shadow-[0_30px_80px_rgba(1,15,12,0.75)]">
              <svg
                viewBox="0 0 660 460"
                className="w-full h-[420px]"
                fill="none"
              >
                <defs>
                  <linearGradient id="orbitStroke" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="50%" stopColor="#14b8a6" />
                    <stop offset="100%" stopColor="#0f766e" />
                  </linearGradient>
                </defs>

                <path
                  d={orbitPath}
                  stroke="rgba(6, 64, 54, 0.9)"
                  strokeWidth="28"
                  strokeLinecap="round"
                  fill="none"
                />

                <path
                  ref={pathRef}
                  d={orbitPath}
                  stroke="url(#orbitStroke)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="18 12"
                  fill="none"
                  style={{ filter: "drop-shadow(0 6px 30px rgba(16,185,129,0.4))" }}
                />

                {STAGES.map((item, idx) => {
                  const path = pathRef.current;
                  let x = 60 + idx * 90;
                  let y = 200 + Math.sin(idx) * 40;

                  try {
                    if (path && path.getTotalLength) {
                      const len = path.getTotalLength();
                      const pt = path.getPointAtLength(
                        (len * idx) / (STAGES.length - 1)
                      );
                      x = pt.x;
                      y = pt.y;
                    }
                  } catch {
                    // fallback coordinates already set
                  }

                  return (
                    <g key={item.id} transform={`translate(${x}, ${y})`}>
                      <circle
                        r={idx === stage ? 26 : 20}
                        fill={idx === stage ? item.accent : "rgba(15,118,110,0.4)"}
                        stroke="rgba(255,255,255,0.35)"
                        strokeWidth={idx === stage ? 3 : 2}
                      />
                      <text
                        fontSize={12}
                        textAnchor="middle"
                        y={4}
                        fill="#fff"
                        opacity={0.85}
                      >
                        {idx + 1}
                      </text>
                    </g>
                  );
                })}

                <foreignObject
                  x="0"
                  y="0"
                  width="660"
                  height="460"
                  pointerEvents="none"
                >
                  <div className="relative w-full h-full">
                    <div
                      ref={travelerRef}
                      className="absolute left-0 top-0"
                      style={{ transform: "translate(-60px,-60px)" }}
                    >
                      <div className="relative w-28 h-28 rounded-3xl bg-[#03130f] shadow-[0_25px_50px_rgba(1,15,12,0.8)] overflow-hidden border border-emerald-400/40">
                        <img
                          src={STAGES[stage].icon}
                          alt="tooth"
                          className="w-full h-full object-cover"
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 to-transparent"
                        />
                      </div>
                      <div
                        className="absolute inset-0 blur-3xl"
                        style={{
                          background: `${STAGES[stage].accent}44`,
                        }}
                      />
                    </div>
                  </div>
                </foreignObject>
              </svg>

              <div className="mt-6 grid grid-cols-3 gap-3 text-center text-emerald-200/70 text-xs uppercase tracking-[0.4em]">
                <div>Departure</div>
                <div>Immersion</div>
                <div>Homecoming</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}