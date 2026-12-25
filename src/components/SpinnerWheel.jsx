import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';

// Alternating royal mehroon, cream, espresso, warm gold, plum-rose, and burnt amber
const SLICE_PALETTE = [
  { fill: '#5E0F21', text: '#FFFFFF' }, // royal mehroon
  { fill: '#F5E6D3', text: '#2A0810' }, // cream-tinted
  { fill: '#3B1712', text: '#FFFFFF' }, // deep espresso
  { fill: '#FFBA64', text: '#2A0810' }, // warm gold
  { fill: '#4A1228', text: '#FFFFFF' }, // plum-rose
  { fill: '#B45309', text: '#FFFFFF' }, // burnt amber
  { fill: '#2A0810', text: '#FFFFFF' }, // shadow mehroon
  { fill: '#F5E6D3', text: '#2A0810' }, // cream-tinted
];

const MARQUEE_COLORS = ['#FFBA64', '#FB7185', '#34D399', '#38BDF8', '#F59E0B'];

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function createSlicePath(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  return [
    'M', cx, cy,
    'L', start.x, start.y,
    'A', r, r, 0, largeArcFlag, 0, end.x, end.y,
    'Z',
  ].join(' ');
}

export default function SpinnerWheel({
  brands,
  drawnIds,
  rotation,
  isSpinning,
  winningBrandId,
  onSlicePass,
  onSpinComplete,
}) {
  const sliceCount = brands.length;
  const sliceAngle = 360 / sliceCount;
  const labelFontSize = sliceCount > 20 ? 9.5 : sliceCount > 16 ? 10.2 : 11.2;
  const lastSliceIndexRef = useRef(0);
  const [pointerTick, setPointerTick] = useState(0);

  const marqueeDots = useMemo(() => {
    const count = 24;
    return Array.from({ length: count }, (_, idx) => {
      const angle = (idx * 360) / count;
      const rad = ((angle - 90) * Math.PI) / 180;
      // Place dots on outer metallic rim (radius ~48.2% of container)
      const leftPct = 50 + 48.2 * Math.cos(rad);
      const topPct = 50 + 48.2 * Math.sin(rad);
      const color = MARQUEE_COLORS[idx % MARQUEE_COLORS.length];
      return { idx, leftPct, topPct, color, delay: (idx % 4) * 0.45 };
    });
  }, []);

  const handleMotionUpdate = (latest) => {
    if (!isSpinning || typeof latest.rotate !== 'number') return;
    const currentSliceIndex = Math.floor(latest.rotate / sliceAngle);
    if (currentSliceIndex !== lastSliceIndexRef.current) {
      lastSliceIndexRef.current = currentSliceIndex;
      setPointerTick((prev) => prev + 1);
      if (onSlicePass) onSlicePass();
    }
  };

  return (
    <div className="relative w-full max-w-[min(640px,92vw,78vh)] aspect-square flex items-center justify-center select-none">
      {/* Top Pointer at 12 o'clock */}
      <motion.div
        key={pointerTick}
        initial={{ rotate: isSpinning ? -13 : 0 }}
        animate={{ rotate: 0 }}
        transition={{ duration: 0.11, ease: 'easeOut' }}
        style={{ originX: '50%', originY: '25%' }}
        className="absolute -top-4 left-1/2 -translate-x-1/2 z-30 drop-shadow-[0_6px_18px_rgba(255,186,100,0.7)] pointer-events-none"
      >
        <svg width="44" height="54" viewBox="0 0 44 54" fill="none">
          <path
            d="M22 52C22 52 40 31.5 40 19C40 9.05887 31.9411 1 22 1C12.0589 1 4 9.05887 4 19C4 31.5 22 52 22 52Z"
            fill="url(#pointerGrad)"
            stroke="#FFFFFF"
            strokeWidth="2.2"
          />
          <circle
            cx="22"
            cy="18"
            r="6"
            fill="#14070B"
            stroke="#FFBA64"
            strokeWidth="2"
          />
          <defs>
            <linearGradient
              id="pointerGrad"
              x1="22"
              y1="1"
              x2="22"
              y2="52"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FFBA64" />
              <stop offset="1" stopColor="#B45309" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Outer Metallic Gold/Mehroon Rim + Marquee Bulbs */}
      <div className="relative w-full h-full rounded-full p-4 sm:p-5 bg-gradient-to-b from-surface-curtain-lit via-surface-curtain-shadow to-surface border-4 border-accent-gold wheel-halo flex items-center justify-center">
        {/* Marquee Dots Ring */}
        <div className="pointer-events-none absolute inset-0 rounded-full">
          {marqueeDots.map((dot) => (
            <span
              key={dot.idx}
              className="absolute w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                left: `${dot.leftPct}%`,
                top: `${dot.topPct}%`,
                backgroundColor: dot.color,
                boxShadow: `0 0 8px ${dot.color}, 0 0 14px ${dot.color}`,
                opacity: 0.92,
              }}
            />
          ))}
        </div>

        {/* Rotating 16-Slice Wheel */}
        <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-accent-gold/80 shadow-inner bg-surface">
          <motion.div
            className="w-full h-full"
            animate={{ rotate: rotation }}
            transition={{
              duration: isSpinning ? 4.5 : 0,
              ease: [0.12, 0.85, 0.18, 1],
            }}
            onUpdate={handleMotionUpdate}
            onAnimationComplete={() => {
              if (isSpinning && onSpinComplete) {
                onSpinComplete();
              }
            }}
          >
            <svg viewBox="0 0 500 500" className="w-full h-full block">
              {brands.map((brand, idx) => {
                const startAngle = idx * sliceAngle;
                const endAngle = startAngle + sliceAngle;
                const midAngle = startAngle + sliceAngle / 2;
                const palette = SLICE_PALETTE[idx % SLICE_PALETTE.length];
                const isDrawn = drawnIds.includes(brand.id);
                const isWinner = winningBrandId === brand.id && !isSpinning;

                const sliceFill = isDrawn && !isWinner ? '#1D0B10' : palette.fill;
                const textFill = isDrawn && !isWinner ? '#9E7F74' : palette.text;

                return (
                  <g
                    key={brand.id}
                    style={{ transition: 'opacity 300ms ease' }}
                  >
                    <path
                      d={createSlicePath(250, 250, 248, startAngle, endAngle)}
                      fill={sliceFill}
                      stroke={isWinner ? '#FFBA64' : 'rgba(255, 186, 100, 0.42)'}
                      strokeWidth={isWinner ? '2.5' : '1.2'}
                    />
                    <text
                      x={250 + 154}
                      y={250}
                      fill={textFill}
                      fontSize={labelFontSize}
                      fontWeight="700"
                      fontFamily='"Space Grotesk", sans-serif'
                      textAnchor="middle"
                      dominantBaseline="central"
                      transform={`rotate(${midAngle - 90}, 250, 250)`}
                      style={{ letterSpacing: '0.01em' }}
                    >
                      {brand.label.length > 20 ? `${brand.label.slice(0, 18)}…` : brand.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </motion.div>
        </div>

        {/* Center Hub: BuildBySamavia. */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-surface border-[3px] border-accent-gold shadow-[0_0_26px_rgba(255,186,100,0.48)] flex flex-col items-center justify-center text-center px-2">
            <span className="font-display italic text-2xl sm:text-3xl text-accent-gold leading-none">
              B
            </span>
            <span className="font-label text-[8px] sm:text-[9px] font-bold text-on-surface tracking-wider uppercase mt-1">
              BuildBySamavia.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
