import React from 'react';
import { motion } from 'framer-motion';
import { BUILD_MODES } from '../data/niches';

export default function BuildRevealCard({
  niche,
  buildMode,
  episodeNumber,
  onReopenCurtains,
}) {
  if (!niche) return null;

  const formattedEpisode = String(episodeNumber).padStart(2, '0');
  const isAnimated = buildMode === BUILD_MODES.ANIMATED;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: 12 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-40 max-w-xl w-full mx-4 sm:mx-6"
    >
      <article
        role="dialog"
        aria-modal="true"
        aria-labelledby="buildRevealTitle"
        className="relative rounded-3xl bg-surface/92 backdrop-blur-xl border-2 border-accent-gold/80 p-7 sm:p-10 shadow-[0_0_96px_rgba(255,186,100,0.4)] flex flex-col items-center text-center gap-5"
      >
        {/* Episode Badge + Creator Tag */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-curtain-mid/80 border border-accent-gold/45 font-label text-xs font-bold text-accent-gold tracking-wider uppercase tabular-nums">
            <span className="w-2 h-2 rounded-full bg-light-emerald shadow-[0_0_8px_#34D399]" />
            EPISODE {formattedEpisode}
          </span>
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-surface-curtain-shadow/80 border border-accent-gold/30 font-label text-xs font-semibold text-on-surface-secondary">
            @samavia_speaks × BuildBySamavia.
          </span>
        </div>

        {/* NOW BUILDING. + Selected Niche */}
        <header className="flex flex-col items-center gap-2">
          <span className="font-headline text-xs sm:text-sm font-extrabold tracking-[0.22em] text-accent-gold uppercase">
            NOW BUILDING.
          </span>
          <h2
            id="buildRevealTitle"
            className="font-display italic text-4xl sm:text-5xl text-on-surface leading-tight"
          >
            {niche.label}
          </h2>
        </header>

        {/* Category Pill + Prominent Hook Line */}
        <div className="w-full rounded-2xl bg-surface-curtain-shadow/80 border border-accent-gold/35 p-5 flex flex-col items-center gap-3">
          <div className="inline-flex items-center px-5 py-2 rounded-full bg-primary/25 border border-accent-gold/70 text-accent-gold font-label text-sm sm:text-base font-bold tracking-wide">
            <span>{buildMode}</span>
          </div>
          <p className="font-body text-base sm:text-lg text-on-surface font-medium">
            &ldquo;What if a{' '}
            <span className="text-accent-gold font-semibold">
              {niche.label}
            </span>{' '}
            had a website?&rdquo;
          </p>
        </div>

        {/* Reopen Curtains Button */}
        <footer>
          <button
            type="button"
            onClick={onReopenCurtains}
            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-gradient-to-b from-primary-lit to-primary text-on-accent-gold font-label text-sm font-bold uppercase tracking-wider border border-accent-gold/80 shadow-[0_4px_0_#78350F,0_12px_28px_rgba(255,186,100,0.35)] hover:scale-[1.02] active:translate-y-0.5 transition-transform whitespace-nowrap"
          >
            <span>Reopen Curtains</span>
          </button>
        </footer>
      </article>
    </motion.div>
  );
}
