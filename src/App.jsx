import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BUILD_MODES, NICHES } from './data/niches.js';
import CurtainStage from './components/CurtainStage.jsx';
import TopBar from './components/TopBar.jsx';
import SpinnerWheel from './components/SpinnerWheel.jsx';
import { playSliceTick, playStopChime } from './utils/sound.js';

const STORAGE_KEY = 'buildbysamavia_niche_spinner_v1';

function loadStoredState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { drawnIds: [], episodeCount: 1 };
    const parsed = JSON.parse(raw);
    const validIds = new Set(NICHES.map((n) => n.id));
    const drawnIds = Array.isArray(parsed.drawnIds)
      ? parsed.drawnIds.filter((id) => validIds.has(id))
      : [];
    const episodeCount =
      Number.isInteger(parsed.episodeCount) && parsed.episodeCount >= 1
        ? parsed.episodeCount
        : Math.min(drawnIds.length + 1, NICHES.length);
    return { drawnIds, episodeCount };
  } catch {
    return { drawnIds: [], episodeCount: 1 };
  }
}

export default function App() {
  const initial = useRef(loadStoredState());

  const [drawnIds, setDrawnIds] = useState(initial.current.drawnIds);
  const [episodeCount, setEpisodeCount] = useState(initial.current.episodeCount);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [buildMode, setBuildMode] = useState(BUILD_MODES.CATALOG);
  const [autoPickMode, setAutoPickMode] = useState(true);

  // Separated stage phases for clean vertical & horizontal recording:
  // 'intro' (centered hook card) -> 'wheel' (centered spinning wheel + result modal) -> curtains closed
  const [stageView, setStageView] = useState('intro');
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [winningNiche, setWinningNiche] = useState(null);
  const [isCurtainClosed, setIsCurtainClosed] = useState(false);

  const pendingWinnerRef = useRef(null);

  // Persist drawn niches + episode count
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ drawnIds, episodeCount })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [drawnIds, episodeCount]);

  const remainingNiches = NICHES.filter((n) => !drawnIds.includes(n.id));
  const allDrawn = remainingNiches.length === 0;

  const handleSpin = useCallback(() => {
    if (isSpinning || allDrawn) return;

    const pool = remainingNiches;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    const chosenIndex = NICHES.findIndex((n) => n.id === chosen.id);

    if (autoPickMode) {
      const nextMode =
        Math.random() < 0.5 ? BUILD_MODES.CATALOG : BUILD_MODES.ANIMATED;
      setBuildMode(nextMode);
    }

    const sliceAngle = 360 / NICHES.length;
    const sliceCenterAngle = chosenIndex * sliceAngle + sliceAngle / 2;
    const jitter = (Math.random() - 0.5) * 10;
    const targetMod = (360 - (sliceCenterAngle + jitter) + 360) % 360;
    const currentMod = ((rotation % 360) + 360) % 360;
    const deltaMod = (targetMod - currentMod + 360) % 360;
    const nextRotation = rotation + 6 * 360 + deltaMod;

    pendingWinnerRef.current = chosen;
    setWinningNiche(null);
    setStageView('wheel');
    setIsSpinning(true);
    setRotation(nextRotation);
  }, [isSpinning, allDrawn, remainingNiches, autoPickMode, rotation]);

  const handleSpinComplete = useCallback(() => {
    const winner = pendingWinnerRef.current;
    setIsSpinning(false);
    if (!winner) return;

    playStopChime(soundEnabled);
    setWinningNiche(winner);
    setDrawnIds((prev) => (prev.includes(winner.id) ? prev : [...prev, winner.id]));
  }, [soundEnabled]);

  const handleResetDrawn = () => {
    if (isSpinning) return;
    setDrawnIds([]);
    setEpisodeCount(1);
    setWinningNiche(null);
    setIsCurtainClosed(false);
    setStageView('intro');
  };

  const handleStartBuilding = () => {
    if (!winningNiche || isSpinning) return;
    setIsCurtainClosed(true);
  };

  const handleReopenCurtains = () => {
    setIsCurtainClosed(false);
    setEpisodeCount((prev) => Math.min(prev + 1, NICHES.length));
    setWinningNiche(null);
    setStageView('intro');
  };

  const formattedDrawn = String(drawnIds.length).padStart(2, '0');
  const formattedEpisode = String(episodeCount).padStart(2, '0');

  return (
    <CurtainStage
      isCurtainClosed={isCurtainClosed}
      selectedNiche={winningNiche}
      buildMode={buildMode}
      episodeNumber={episodeCount}
      onReopenCurtains={handleReopenCurtains}
    >
      <TopBar
        episodeNumber={episodeCount}
        totalNiches={NICHES.length}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((s) => !s)}
        onResetDrawn={handleResetDrawn}
        drawnCount={drawnIds.length}
        isSpinning={isSpinning}
      />

      {/* Centered Stage Area (works cleanly in both Horizontal 16:9 & Vertical 9:16) */}
      <main className="flex-1 min-h-0 flex items-center justify-center py-2">
        <AnimatePresence mode="wait">
          {stageView === 'intro' ? (
            <motion.section
              key="intro-card"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -16 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-xl mx-auto"
            >
              <article className="rounded-3xl bg-surface/85 backdrop-blur-md border border-accent-gold/35 p-5 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.65)] flex flex-col gap-4">
                {/* Series Tag Pill */}
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-curtain-mid/70 border border-accent-gold/40 text-accent-gold">
                    <span className="w-2 h-2 rounded-full bg-accent-gold" />
                    <span className="font-label text-xs font-bold tracking-wider uppercase">
                      THE WEB DESIGN SERIES
                    </span>
                  </span>
                </div>

                {/* Dynamic Headline (2 cohesive styles: Syne uppercase + Playfair italic accent) */}
                <header className="flex flex-col gap-1">
                  <h1 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface uppercase tracking-tight leading-tight">
                    WHAT IF A{' '}
                    <span className="font-display italic font-bold text-accent-gold normal-case tracking-normal">
                      your niche
                    </span>{' '}
                    HAD A WEBSITE?
                  </h1>
                </header>

                {/* Build Style Selector */}
                <div className="flex flex-col gap-2.5">
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="font-label text-xs font-semibold tracking-wider text-on-surface-secondary uppercase">
                      Build Mode
                    </span>
                    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={autoPickMode}
                        onChange={(e) => setAutoPickMode(e.target.checked)}
                        className="rounded bg-surface border-accent-gold/50 text-primary focus:ring-accent-gold/50 w-4 h-4 accent-[#B45309]"
                      />
                      <span className="font-label text-xs text-on-surface-secondary">
                        Auto-pick on spin
                      </span>
                    </label>
                  </div>

                  <div
                    className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                    role="radiogroup"
                    aria-label="Build style mode"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setAutoPickMode(false);
                        setBuildMode(BUILD_MODES.CATALOG);
                      }}
                      aria-pressed={!autoPickMode && buildMode === BUILD_MODES.CATALOG}
                      className={`flex items-center justify-center px-4 py-2.5 rounded-full border font-label text-xs font-semibold transition-all ${
                        !autoPickMode && buildMode === BUILD_MODES.CATALOG
                          ? 'border-accent-gold bg-accent-gold text-on-accent-gold shadow-[0_0_18px_rgba(255,186,100,0.32)] font-bold'
                          : 'border-accent-gold/25 bg-surface/55 text-on-surface-secondary hover:border-accent-gold/60 hover:text-on-surface'
                      }`}
                    >
                      <span className="truncate">{BUILD_MODES.CATALOG}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setAutoPickMode(false);
                        setBuildMode(BUILD_MODES.ANIMATED);
                      }}
                      aria-pressed={!autoPickMode && buildMode === BUILD_MODES.ANIMATED}
                      className={`flex items-center justify-center px-4 py-2.5 rounded-full border font-label text-xs font-semibold transition-all ${
                        !autoPickMode && buildMode === BUILD_MODES.ANIMATED
                          ? 'border-accent-gold bg-accent-gold text-on-accent-gold shadow-[0_0_18px_rgba(255,186,100,0.32)] font-bold'
                          : 'border-accent-gold/25 bg-surface/55 text-on-surface-secondary hover:border-accent-gold/60 hover:text-on-surface'
                      }`}
                    >
                      <span className="truncate">{BUILD_MODES.ANIMATED}</span>
                    </button>
                  </div>
                </div>

                {/* Primary Spin Action */}
                <button
                  type="button"
                  onClick={handleSpin}
                  disabled={isSpinning || allDrawn}
                  className="w-full inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-gradient-to-b from-primary-lit to-primary text-on-accent-gold font-label text-sm sm:text-base font-bold uppercase tracking-wider border border-accent-gold/80 shadow-[0_5px_0_#78350F,0_12px_28px_rgba(255,186,100,0.28)] hover:scale-[1.02] hover:shadow-[0_5px_0_#78350F,0_16px_36px_rgba(255,186,100,0.45)] active:translate-y-1 active:shadow-[0_2px_0_#78350F] disabled:opacity-55 disabled:cursor-not-allowed transition-transform"
                >
                  <span>
                    {allDrawn
                      ? 'ALL 16 DRAWN — RESET TO REPLAY'
                      : 'SPIN THE WHEEL'}
                  </span>
                </button>

                {/* Bottom Tracker (Non-interactive segmented status bar) */}
                <footer className="pt-3.5 border-t border-accent-gold/20 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-xs font-semibold text-on-surface-secondary tabular-nums uppercase tracking-wider">
                      {formattedDrawn} / {NICHES.length} DRAWN{' '}
                      <span className="text-accent-gold mx-1">•</span> EPISODE{' '}
                      {formattedEpisode}
                    </span>
                    <span className="font-label text-xs font-semibold text-accent-gold tabular-nums">
                      {remainingNiches.length} left
                    </span>
                  </div>

                  <div
                    className="flex items-center gap-1.5"
                    aria-label="Drawn niches progress"
                  >
                    {NICHES.map((niche) => {
                      const isDrawn = drawnIds.includes(niche.id);
                      return (
                        <span
                          key={niche.id}
                          title={niche.label}
                          className={`flex-1 h-2 rounded-full transition-colors ${
                            isDrawn
                              ? 'bg-accent-gold shadow-[0_0_8px_rgba(255,186,100,0.5)]'
                              : 'bg-on-surface-secondary/15'
                          }`}
                        />
                      );
                    })}
                  </div>
                </footer>
              </article>
            </motion.section>
          ) : (
            <motion.section
              key="wheel-stage"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="w-full flex flex-col items-center justify-center"
            >
              <SpinnerWheel
                niches={NICHES}
                drawnIds={drawnIds}
                rotation={rotation}
                isSpinning={isSpinning}
                winningNicheId={winningNiche?.id ?? null}
                onSlicePass={() => playSliceTick(soundEnabled)}
                onSpinComplete={handleSpinComplete}
              />
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Result Popover Card (No Close Button: Spin Again or Let's Start Building) */}
      <AnimatePresence>
        {winningNiche && !isCurtainClosed && !isSpinning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-surface/75 backdrop-blur-sm"
          >
            <motion.article
              initial={{ opacity: 0, scale: 0.9, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="resultNicheTitle"
              className="rounded-3xl bg-surface/95 backdrop-blur-xl border border-accent-gold/65 p-7 sm:p-9 shadow-[0_0_72px_rgba(255,186,100,0.34)] max-w-md w-full flex flex-col items-center text-center gap-5"
            >
              <span className="inline-flex items-center px-4 py-1 rounded-full bg-surface-curtain-mid/80 border border-accent-gold/45 font-label text-xs font-bold text-accent-gold tabular-nums uppercase tracking-wider">
                EPISODE {formattedEpisode} LOCKED
              </span>

              <div className="flex flex-col items-center gap-2.5">
                <h2
                  id="resultNicheTitle"
                  className="font-display italic text-3xl sm:text-4xl text-on-surface leading-tight"
                >
                  {winningNiche.label}
                </h2>
                <span className="inline-flex items-center px-4 py-1 rounded-full bg-surface-curtain-shadow border border-accent-gold/35 font-label text-xs font-semibold text-accent-gold">
                  <span>{buildMode}</span>
                </span>
              </div>

              <p className="font-body text-base sm:text-lg text-on-surface font-medium">
                &ldquo;What if a{' '}
                <span className="text-accent-gold font-semibold">
                  {winningNiche.label}
                </span>{' '}
                had a website?&rdquo;
              </p>

              <footer className="w-full flex items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleSpin}
                  disabled={allDrawn}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-surface/85 text-on-surface border border-accent-gold/45 hover:border-accent-gold disabled:opacity-45 disabled:cursor-not-allowed font-label text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Spin Again
                </button>

                <button
                  type="button"
                  onClick={handleStartBuilding}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-gradient-to-b from-primary-lit to-primary text-on-accent-gold border border-accent-gold/80 font-label text-xs sm:text-sm font-bold shadow-[0_4px_0_#78350F,0_10px_24px_rgba(255,186,100,0.32)] hover:scale-[1.02] active:translate-y-0.5 transition-transform whitespace-nowrap"
                >
                  Start Building &rarr;
                </button>
              </footer>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </CurtainStage>
  );
}
