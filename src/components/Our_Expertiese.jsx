import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ExpertiseCards = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const cards = [
    {
      id: 1,
      title: "Cosmetic",
      subtitle: "Dentistry",
      description:
        "Transform your smile with advanced cosmetic procedures including veneers, whitening, and smile design — delivering natural-looking, confidence-boosting results.",
      image:"/laproscopic_surgery.png",     
       color: "emerald"
    },
    {
      id: 2,
      title: "Dental",
      subtitle: "Implants",
      description:
        "Permanent, natural-looking tooth replacement with precision implant technology — restoring function, aesthetics, and your confidence to smile again.",
      image:"/robotic_surgery.jpg",
      color: "teal"
    },
    {
      id: 3,
      title: "Root Canal",
      subtitle: "Treatment",
      description:
        "Painless, modern endodontic therapy using advanced techniques — saving your natural teeth while ensuring comfort and long-lasting oral health.",
      image:
        "/laser_surgery.jpg",
      color: "cyan"
    },
    {
      id: 4,
      title: "Orthodontics",
      subtitle: "& Braces",
      description:
        "Comprehensive teeth alignment solutions with traditional braces, clear aligners, and modern orthodontic care — achieving perfect smiles for all ages.",
      image:
        "/gastro_intestinal.jpg",
      color: "emerald"
    }
  ];

  const getCardWidth = (index) => {
    if (hoveredIndex === null) return "25%";
    if (hoveredIndex === index) return "52%";
    return "16%";
  };

  return (
    <div className="w-full py-16 sm:py-20 lg:py-24 bg-[#041f1c] relative overflow-hidden px-8">
      {/* Enhanced decorative background elements */}
      <div className="absolute top-0 right-0 -z-10 h-[700px] w-[700px] rounded-full bg-gradient-to-br from-emerald-600/20 to-teal-500/15 blur-3xl" />
      <div className="absolute bottom-0 left-0 -z-10 h-[700px] w-[700px] rounded-full bg-gradient-to-tr from-teal-600/15 to-emerald-600/20 blur-3xl" />
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/10 to-transparent mix-blend-overlay" />

      <div className="w-full max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="w-full mb-8 text-center">
          <h2 className="mt-4 text-3xl md:text-5xl font-light tracking-tight text-white">
            Our <span className="font-medium">Expertise</span>
          </h2>
          <p className="mt-4 text-white/80 max-w-3xl mx-auto text-lg">
            Comprehensive dental care with modern technology and expert precision — from smile makeovers to restorative treatments, ensuring healthy, beautiful smiles.
          </p>
        </div>

        <div className="w-full h-[600px] flex gap-4">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              className="relative rounded-[2rem] overflow-hidden cursor-pointer shadow-2xl shadow-emerald-950/50"
              style={{
                width: getCardWidth(index)
              }}
              animate={{
                width: getCardWidth(index)
              }}
              transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Background Image */}
              <motion.div
                className="absolute inset-0"
                animate={{
                  scale: hoveredIndex === index ? 1.05 : 1
                }}
                transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-emerald-900/50 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 to-teal-600/15 mix-blend-overlay" />
              </motion.div>

              {/* Colored Indicator Dot */}
              <motion.div
                className="absolute top-6 left-6 w-3 h-3 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 shadow-lg ring-2 ring-emerald-400/50"
                animate={{
                  scale: hoveredIndex === index ? 1.3 : 1
                }}
                transition={{ duration: 0.3 }}
              />

              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-8">
                <motion.div
                  initial={false}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-white text-3xl font-light leading-tight mb-1">
                    {card.title}
                  </h3>
                  <h3 className="text-white text-3xl font-medium leading-tight mb-6">
                    {card.subtitle}
                  </h3>

                  {/* Description - Fade only, reserve space to avoid bounce */}
                  <div className="relative min-h-[140px]">
                    <AnimatePresence mode="wait">
                      {hoveredIndex === index && (
                        <motion.div
                          key="desc"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="absolute inset-0"
                        >
                          <p className="text-white/90 text-lg font-light leading-relaxed mb-6 max-w-md">
                            {card.description}
                          </p>

                          <motion.button
                            className="bg-white text-emerald-900 hover:bg-emerald-50 font-semibold px-8 py-3 rounded-full transition-all duration-200 w-fit shadow-lg"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            Learn more
                          </motion.button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExpertiseCards;
