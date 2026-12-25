import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BUILD_MODES, NICHES } from './data/niches.js';
import CurtainStage from './components/CurtainStage.jsx';
import TopBar from './components/TopBar.jsx';
import SpinnerWheel from './components/SpinnerWheel.jsx';
import { playSliceTick, playStopChime } from './utils/sound.js';

const STORAGE_KEY = 'buildbysamavia_brand_spinner_v1';
const DEFAULT_BRANDS = NICHES.map(({ id, label }) => ({ id, label, isCustom: false }));

function loadStoredState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        customBrands: [],
        drawnIds: [],
        episodeCount: 1,
      };
    }
    const parsed = JSON.parse(raw);
    const customBrands = Array.isArray(parsed.customBrands)
      ? parsed.customBrands.filter(
          (b) => b && typeof b.id === 'string' && typeof b.label === 'string' && b.label.trim()
        )
      : [];
    const allIds = new Set([...DEFAULT_BRANDS, ...customBrands].map((b) => b.id));
    const drawnIds = Array.isArray(parsed.drawnIds)
      ? parsed.drawnIds.filter((id) => allIds.has(id))
      : [];
    const episodeCount =
      Number.isInteger(parsed.episodeCount) && parsed.episodeCount >= 1
        ? parsed.episodeCount
        : Math.min(drawnIds.length + 1, allIds.size);
    return { customBrands, drawnIds, episodeCount };
  } catch {
    return { customBrands: [], drawnIds: [], episodeCount: 1 };
  }
}

export default function App() {
  const initial = useRef(loadStoredState());

  const [customBrands, setCustomBrands] = useState(initial.current.customBrands);
  const [drawnIds, setDrawnIds] = useState(initial.current.drawnIds);
  const [episodeCount, setEpisodeCount] = useState(initial.current.episodeCount);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [buildMode, setBuildMode] = useState(BUILD_MODES.CATALOG);
  const [autoPickMode, setAutoPickMode] = useState(true);

  const [stageView, setStageView] = useState('intro');
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [winningBrand, setWinningBrand] = useState(null);
  const [isCurtainClosed, setIsCurtainClosed] = useState(false);

  const [isAddBrandOpen, setIsAddBrandOpen] = useState(false);
  const [newBrandName, setNewBrandName] = useState('');
  const [brandError, setBrandError] = useState('');

  const pendingWinnerRef = useRef(null);

  const brands = [...DEFAULT_BRANDS, ...customBrands];

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ customBrands, drawnIds, episodeCount })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [customBrands, drawnIds, episodeCount]);

  const remainingBrands = brands.filter((b) => !drawnIds.includes(b.id));
  const allDrawn = remainingBrands.length === 0;

  const handleSpin = useCallback(() => {
    if (isSpinning || allDrawn) return;

    const pool = remainingBrands;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    const chosenIndex = brands.findIndex((b) => b.id === chosen.id);

    if (autoPickMode) {
      const nextMode =
        Math.random() < 0.5 ? BUILD_MODES.CATALOG : BUILD_MODES.ANIMATED;
      setBuildMode(nextMode);
    }

    const sliceAngle = 360 / brands.length;
    const sliceCenterAngle = chosenIndex * sliceAngle + sliceAngle / 2;
    const jitter = (Math.random() - 0.5) * Math.min(10, sliceAngle * 0.45);
    const targetMod = (360 - (sliceCenterAngle + jitter) + 360) % 360;
    const currentMod = ((rotation % 360) + 360) % 360;
    const deltaMod = (targetMod - currentMod + 360) % 360;
    const nextRotation = rotation + 6 * 360 + deltaMod;

    pendingWinnerRef.current = chosen;
    setWinningBrand(null);
    setStageView('wheel');
    setIsSpinning(true);
    setRotation(nextRotation);
  }, [isSpinning, allDrawn, remainingBrands, brands, autoPickMode, rotation]);

  const handleSpinComplete = useCallback(() => {
    const winner = pendingWinnerRef.current;
    setIsSpinning(false);
    if (!winner) return;

    playStopChime(soundEnabled);
    setWinningBrand(winner);
    setDrawnIds((prev) => (prev.includes(winner.id) ? prev : [...prev, winner.id]));
  }, [soundEnabled]);

  const handleResetDrawn = () => {
    if (isSpinning) return;
    setDrawnIds([]);
    setEpisodeCount(1);
    setWinningBrand(null);
    setIsCurtainClosed(false);
    setStageView('intro');
  };

  const handleStartBuilding = () => {
    if (!winningBrand || isSpinning) return;
    setIsCurtainClosed(true);
  };

  const handleReopenCurtains = () => {
    setIsCurtainClosed(false);
    setEpisodeCount((prev) => Math.min(prev + 1, brands.length));
    setWinningBrand(null);
    setStageView('intro');
  };

  const handleAddBrand = (e) => {
    e.preventDefault();
    const trimmed = newBrandName.trim();
    if (!trimmed) {
      setBrandError('Please enter a brand name.');
      return;
    }
    const exists = brands.some(
      (b) => b.label.toLowerCase() === trimmed.toLowerCase()
    );
    if (exists) {
      setBrandError('This brand is already on the wheel.');
      return;
    }
    const newBrand = {
      id: `custom-${Date.now()}`,
      label: trimmed,
      isCustom: true,
    };
    setCustomBrands((prev) => [...prev, newBrand]);
    setNewBrandName('');
    setBrandError('');
  };

  const handleRemoveCustomBrand = (id) => {
    setCustomBrands((prev) => prev.filter((b) => b.id !== id));
    setDrawnIds((prev) => prev.filter((dId) => dId !== id));
    if (winningBrand?.id === id) {
      setWinningBrand(null);
    }
  };

  const formattedDrawn = String(drawnIds.length).padStart(2, '0');
  const formattedEpisode = String(episodeCount).padStart(2, '0');

  return (
    <CurtainStage
      isCurtainClosed={isCurtainClosed}
      selectedBrand={winningBrand}
      buildMode={buildMode}
      episodeNumber={episodeCount}
      onReopenCurtains={handleReopenCurtains}
    >
      <TopBar
        episodeNumber={episodeCount}
        totalBrands={brands.length}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((s) => !s)}
        onResetDrawn={handleResetDrawn}
        onOpenAddBrand={() => {
          setBrandError('');
          setIsAddBrandOpen(true);
        }}
        drawnCount={drawnIds.length}
        isSpinning={isSpinning}
      />

      {/* Centered Stage Area */}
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

                {/* Dynamic Headline */}
                <header className="flex flex-col gap-1">
                  <h1 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface uppercase tracking-tight leading-tight">
                    WHAT IF{' '}
                    <span className="font-display italic font-bold text-accent-gold normal-case tracking-normal">
                      your brand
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
                      ? `ALL ${brands.length} DRAWN — RESET TO REPLAY`
                      : 'SPIN THE WHEEL'}
                  </span>
                </button>

                {/* Bottom Tracker */}
                <footer className="pt-3.5 border-t border-accent-gold/20 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-xs font-semibold text-on-surface-secondary tabular-nums uppercase tracking-wider">
                      {formattedDrawn} / {brands.length} DRAWN{' '}
                      <span className="text-accent-gold mx-1">•</span> EPISODE{' '}
                      {formattedEpisode}
                    </span>
                    <span className="font-label text-xs font-semibold text-accent-gold tabular-nums">
                      {remainingBrands.length} left
                    </span>
                  </div>

                  <div
                    className="flex items-center gap-1.5"
                    aria-label="Drawn brands progress"
                  >
                    {brands.map((brand) => {
                      const isDrawn = drawnIds.includes(brand.id);
                      return (
                        <span
                          key={brand.id}
                          title={brand.label}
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
                brands={brands}
                drawnIds={drawnIds}
                rotation={rotation}
                isSpinning={isSpinning}
                winningBrandId={winningBrand?.id ?? null}
                onSlicePass={() => playSliceTick(soundEnabled)}
                onSpinComplete={handleSpinComplete}
              />
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Result Popover Card */}
      <AnimatePresence>
        {winningBrand && !isCurtainClosed && !isSpinning && (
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
              aria-labelledby="resultBrandTitle"
              className="rounded-3xl bg-surface/95 backdrop-blur-xl border border-accent-gold/65 p-7 sm:p-9 shadow-[0_0_72px_rgba(255,186,100,0.34)] max-w-md w-full flex flex-col items-center text-center gap-5"
            >
              <span className="inline-flex items-center px-4 py-1 rounded-full bg-surface-curtain-mid/80 border border-accent-gold/45 font-label text-xs font-bold text-accent-gold tabular-nums uppercase tracking-wider">
                EPISODE {formattedEpisode} LOCKED
              </span>

              <div className="flex flex-col items-center gap-2.5">
                <h2
                  id="resultBrandTitle"
                  className="font-display italic text-3xl sm:text-4xl text-on-surface leading-tight"
                >
                  {winningBrand.label}
                </h2>
                <span className="inline-flex items-center px-4 py-1 rounded-full bg-surface-curtain-shadow border border-accent-gold/35 font-label text-xs font-semibold text-accent-gold">
                  <span>{buildMode}</span>
                </span>
              </div>

              <p className="font-body text-base sm:text-lg text-on-surface font-medium">
                &ldquo;What if{' '}
                <span className="text-accent-gold font-semibold">
                  {winningBrand.label}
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

      {/* Add Brand Modal */}
      <AnimatePresence>
        {isAddBrandOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface/80 backdrop-blur-sm"
          >
            <motion.article
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="addBrandModalTitle"
              className="rounded-3xl bg-surface/95 backdrop-blur-xl border border-accent-gold/60 p-6 sm:p-7 shadow-[0_0_64px_rgba(255,186,100,0.28)] max-w-md w-full flex flex-col gap-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h2
                  id="addBrandModalTitle"
                  className="font-headline text-lg font-extrabold text-on-surface uppercase tracking-wide"
                >
                  Add Brand to Wheel
                </h2>
                <button
                  type="button"
                  onClick={() => setIsAddBrandOpen(false)}
                  aria-label="Close Add Brand modal"
                  className="w-8 h-8 rounded-full bg-surface-curtain-shadow border border-accent-gold/30 text-on-surface-secondary hover:text-on-surface flex items-center justify-center text-sm font-bold"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleAddBrand} className="flex flex-col gap-2.5">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newBrandName}
                    onChange={(e) => {
                      setNewBrandName(e.target.value);
                      if (brandError) setBrandError('');
                    }}
                    placeholder="e.g. Nike, Crumbl, Khaadi..."
                    maxLength={32}
                    autoFocus
                    className="flex-1 px-4 py-2.5 rounded-full bg-surface-curtain-shadow/80 border border-accent-gold/40 text-on-surface placeholder:text-on-surface-secondary/50 font-body text-sm focus:outline-none focus:border-accent-gold"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-gradient-to-b from-primary-lit to-primary text-on-accent-gold font-label text-xs font-bold uppercase tracking-wider border border-accent-gold/80 hover:scale-[1.02] transition-transform whitespace-nowrap"
                  >
                    Add
                  </button>
                </div>
                {brandError && (
                  <p className="text-xs text-light-rose px-2">{brandError}</p>
                )}
              </form>

              {customBrands.length > 0 && (
                <div className="flex flex-col gap-2 pt-2 border-t border-accent-gold/20">
                  <span className="font-label text-xs font-semibold text-on-surface-secondary uppercase tracking-wider">
                    Custom Brands Added ({customBrands.length})
                  </span>
                  <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto pr-1">
                    {customBrands.map((b) => (
                      <span
                        key={b.id}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-curtain-mid/70 border border-accent-gold/40 text-xs font-semibold text-on-surface"
                      >
                        <span>{b.label}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveCustomBrand(b.id)}
                          aria-label={`Remove ${b.label}`}
                          className="text-accent-gold hover:text-light-rose font-bold leading-none"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <p className="font-body text-xs text-on-surface-secondary/80">
                Total brands on wheel: <span className="text-accent-gold font-semibold">{brands.length}</span>
              </p>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </CurtainStage>
  );
}
