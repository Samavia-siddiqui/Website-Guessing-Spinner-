import React from 'react';

export default function TopBar({
  episodeNumber,
  totalBrands,
  soundEnabled,
  onToggleSound,
  onResetDrawn,
  onOpenAddBrand,
  drawnCount,
  isSpinning,
}) {
  const formattedEpisode = String(episodeNumber).padStart(2, '0');

  return (
    <header className="flex flex-wrap items-center justify-between gap-3 shrink-0 pt-1">
      {/* Left: Avatar badge + @samavia_speaks • BuildBySamavia. */}
      <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-surface/85 backdrop-blur-md border border-accent-gold/30 shadow-lg">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-surface-curtain-lit to-surface-curtain-shadow border border-accent-gold flex items-center justify-center shrink-0">
          <span className="font-display italic text-sm font-bold text-accent-gold leading-none">
            S
          </span>
        </div>
        <span className="font-label text-xs sm:text-[13px] font-semibold text-on-surface tracking-wide">
          @samavia_speaks <span className="text-accent-gold mx-1">•</span>{' '}
          <span className="text-on-surface-secondary">BuildBySamavia.</span>
        </span>
      </div>

      {/* Right: Episode pill + Add Brand + Sound toggle + Reset Drawn */}
      <div className="flex flex-wrap items-center gap-2.5">
        <span
          role="status"
          className="inline-flex items-center px-4 py-2 rounded-full bg-surface/85 backdrop-blur-md border border-accent-gold/30 text-accent-gold font-label text-xs font-semibold tracking-wider tabular-nums uppercase"
        >
          EPISODE {formattedEpisode} / {totalBrands}
        </span>

        <button
          type="button"
          onClick={onOpenAddBrand}
          disabled={isSpinning}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-surface/85 backdrop-blur-md text-accent-gold border border-accent-gold/40 hover:text-on-surface hover:border-accent-gold disabled:opacity-45 disabled:cursor-not-allowed transition-colors font-label text-xs font-semibold tracking-wider"
        >
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          <span>Add Brand</span>
        </button>

        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Mute stage sound' : 'Unmute stage sound'}
          aria-pressed={soundEnabled}
          title={soundEnabled ? 'Sound On' : 'Sound Muted'}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface/85 backdrop-blur-md text-accent-gold border border-accent-gold/30 hover:text-on-surface hover:border-accent-gold/70 transition-colors"
        >
          {soundEnabled ? (
            <svg
              className="w-[18px] h-[18px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          ) : (
            <svg
              className="w-[18px] h-[18px] text-on-surface-secondary/60"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          )}
        </button>

        <button
          type="button"
          onClick={onResetDrawn}
          disabled={isSpinning || drawnCount === 0}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-surface/85 backdrop-blur-md text-on-surface-secondary border border-accent-gold/30 hover:text-on-surface hover:border-accent-gold/70 disabled:opacity-45 disabled:cursor-not-allowed transition-colors font-label text-xs font-semibold tracking-wider"
        >
          <svg
            className="w-3.5 h-3.5 text-accent-gold"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          <span>Reset Drawn</span>
        </button>
      </div>
    </header>
  );
}
