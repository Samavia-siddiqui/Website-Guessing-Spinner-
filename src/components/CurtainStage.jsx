import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BuildRevealCard from './BuildRevealCard.jsx';

const FEST_LIGHTS = [
  { cx: 60, cy: 30, color: '#FFBA64', cls: 'bulb-twinkle-1' },
  { cx: 140, cy: 46, color: '#FB7185', cls: 'bulb-twinkle-2' },
  { cx: 225, cy: 45, color: '#38BDF8', cls: 'bulb-twinkle-3' },
  { cx: 305, cy: 30, color: '#34D399', cls: 'bulb-twinkle-1' },
  { cx: 420, cy: 38, color: '#F59E0B', cls: 'bulb-twinkle-2' },
  { cx: 505, cy: 54, color: '#FFBA64', cls: 'bulb-twinkle-3' },
  { cx: 595, cy: 55, color: '#FB7185', cls: 'bulb-twinkle-1' },
  { cx: 685, cy: 40, color: '#34D399', cls: 'bulb-twinkle-2' },
  { cx: 815, cy: 36, color: '#38BDF8', cls: 'bulb-twinkle-3' },
  { cx: 905, cy: 51, color: '#FFBA64', cls: 'bulb-twinkle-1' },
  { cx: 995, cy: 50, color: '#F59E0B', cls: 'bulb-twinkle-2' },
  { cx: 1085, cy: 35, color: '#FB7185', cls: 'bulb-twinkle-3' },
  { cx: 1210, cy: 31, color: '#34D399', cls: 'bulb-twinkle-1' },
  { cx: 1295, cy: 43, color: '#FFBA64', cls: 'bulb-twinkle-2' },
  { cx: 1380, cy: 32, color: '#38BDF8', cls: 'bulb-twinkle-3' },
];

export default function CurtainStage({
  isCurtainClosed,
  selectedBrand,
  buildMode,
  episodeNumber,
  onReopenCurtains,
  children,
}) {
  const [showCard, setShowCard] = useState(false);

  // Reveal card once the 0.8s curtain-close animation finishes
  useEffect(() => {
    if (!isCurtainClosed) {
      setShowCard(false);
      return;
    }
    const timer = setTimeout(() => {
      setShowCard(true);
    }, 760);
    return () => clearTimeout(timer);
  }, [isCurtainClosed]);

  return (
    <div className="relative min-h-screen lg:h-screen w-full velvet-curtain-bg flex flex-col justify-between overflow-hidden">
      {/* Edge vignette & top shadow */}
      <div className="pointer-events-none absolute inset-0 curtain-edge-vignette z-0" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 stage-top-shadow z-0" />

      {/* Subtle warm floating dust particles */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <span className="dust-particle absolute top-[22%] left-[18%] w-1.5 h-1.5 rounded-full bg-light-gold/60 blur-[1px]" />
        <span
          className="dust-particle absolute top-[45%] left-[12%] w-2 h-2 rounded-full bg-light-amber/40 blur-[2px]"
          style={{ animationDelay: '1.5s' }}
        />
        <span
          className="dust-particle absolute top-[68%] left-[44%] w-1.5 h-1.5 rounded-full bg-light-gold/50 blur-[1px]"
          style={{ animationDelay: '2.8s' }}
        />
        <span
          className="dust-particle absolute top-[30%] right-[16%] w-2 h-2 rounded-full bg-light-rose/40 blur-[2px]"
          style={{ animationDelay: '0.9s' }}
        />
        <span
          className="dust-particle absolute top-[74%] right-[24%] w-1.5 h-1.5 rounded-full bg-light-gold/55 blur-[1px]"
          style={{ animationDelay: '3.6s' }}
        />
      </div>

      {/* Top Colorful Festoon String Lights (always glowing above curtains) */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-28 sm:h-32 z-50 overflow-hidden"
        aria-hidden="true"
      >
        <svg viewBox="0 0 1440 130" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <filter id="bulbGlow" x="-120%" y="-120%" width="340%" height="340%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path d="M -20 6 Q 180 78 380 12" fill="none" stroke="#14070B" strokeWidth="3" />
          <path d="M 340 10 Q 560 92 780 14" fill="none" stroke="#14070B" strokeWidth="3" />
          <path d="M 740 12 Q 960 84 1180 10" fill="none" stroke="#14070B" strokeWidth="3" />
          <path d="M 1140 10 Q 1300 72 1460 8" fill="none" stroke="#14070B" strokeWidth="3" />
          {FEST_LIGHTS.map((bulb, i) => (
            <g
              key={i}
              filter="url(#bulbGlow)"
              className={bulb.cls}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            >
              <circle cx={bulb.cx} cy={bulb.cy} r="14" fill={bulb.color} opacity="0.28" />
              <circle cx={bulb.cx} cy={bulb.cy} r="5.5" fill={bulb.color} />
            </g>
          ))}
        </svg>
      </div>

      {/* Main Stage Content */}
      <div className="relative z-10 flex flex-col justify-between flex-1 min-h-0 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-stage-pad py-4 lg:py-5 gap-3 lg:gap-4">
        {children}
      </div>

      {/* Curtain-Close Overlay (Left & Right Royal Mehroon Velvet Panels) */}
      <div
        className={`fixed inset-0 z-40 flex items-center justify-center overflow-hidden ${
          isCurtainClosed ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-hidden={!isCurtainClosed}
      >
        <motion.div
          initial={false}
          animate={{ x: isCurtainClosed ? '0%' : '-100%' }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="curtain-closed-panel absolute inset-y-0 left-0 w-1/2 border-r border-accent-gold/25 shadow-[inset_-24px_0_48px_rgba(20,7,11,0.85)]"
        />
        <motion.div
          initial={false}
          animate={{ x: isCurtainClosed ? '0%' : '100%' }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="curtain-closed-panel absolute inset-y-0 right-0 w-1/2 border-l border-accent-gold/25 shadow-[inset_24px_0_48px_rgba(20,7,11,0.85)]"
        />

        {/* Center Warm Spotlight */}
        <motion.div
          initial={false}
          animate={{ opacity: isCurtainClosed ? 1 : 0 }}
          transition={{ duration: 0.5 }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,186,100,0.22)_0%,rgba(20,7,11,0.55)_65%,rgba(20,7,11,0.88)_100%)]"
        />

        {/* Build Reveal Card */}
        <AnimatePresence>
          {isCurtainClosed && showCard && (
            <BuildRevealCard
              brand={selectedBrand}
              buildMode={buildMode}
              episodeNumber={episodeNumber}
              onReopenCurtains={onReopenCurtains}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
