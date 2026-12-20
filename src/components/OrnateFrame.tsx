import React, { Suspense, lazy, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Brain, X } from 'lucide-react';
import dragonSealImg from '../assets/images/ninja_dragon_seal_1797592575059.webp';
import dragonWatermarkImg from '../assets/images/ninja_dragon_watermark_1797592575089.webp';
import type { AppThemeId } from '../types/cos';

const SecretV17ManualModal = lazy(() => import('./SecretV17ManualModal'));
const SEAL_HOLD_MS = 7000;
const SEAL_DRAG_THRESHOLD_PX = 10;

interface OrnateCornerHardwareProps {
  variant?: 'hero' | 'card' | 'compact';
  showDiamonds?: boolean;
}

const CornerBracketSvg: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  sizeClass: string;
}> = ({ position, sizeClass }) => {
  const gradId = `brass-corner-${position}-${useId().replace(/:/g, '')}`;
  const transformMap = {
    tl: '',
    tr: 'scale(-1, 1)',
    bl: 'scale(1, -1)',
    br: 'scale(-1, -1)',
  } as const;
  const posClassMap = {
    tl: 'top-0 left-0',
    tr: 'top-0 right-0',
    bl: 'bottom-0 left-0',
    br: 'bottom-0 right-0',
  } as const;

  return (
    <svg
      viewBox="0 0 28 28"
      aria-hidden="true"
      className={`ornate-hardware absolute ${posClassMap[position]} ${sizeClass} z-20`}
      style={{ transform: transformMap[position] }}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D4B475" />
          <stop offset="48%" stopColor="#A68446" />
          <stop offset="100%" stopColor="#4D3A1A" />
        </linearGradient>
      </defs>
      {/* Stepped beveled corner L-plate */}
      <path
        d="M1 24 V6 L6 1 H24 V4.5 H7.5 L4.5 7.5 V24 Z"
        fill={`url(#${gradId})`}
        stroke="#2E210C"
        strokeWidth="0.7"
      />
      {/* Corner decorative inner notch */}
      <path
        d="M5.5 14 V6.8 L6.8 5.5 H14"
        fill="none"
        stroke="#E6D3B3"
        strokeOpacity="0.52"
        strokeWidth="0.7"
      />
      {/* Metallic brass rivet stud */}
      <circle cx="5.2" cy="5.2" r="1.75" fill="#D4B475" stroke="#4D3A1A" strokeWidth="0.75" />
    </svg>
  );
};

export const CenterDiamondFinial: React.FC<{
  position: 'top' | 'bottom';
  compact?: boolean;
}> = ({ position, compact = false }) => {
  const gradId = `diamond-plate-${position}-${useId().replace(/:/g, '')}`;
  return (
    <svg
      viewBox="0 0 64 16"
      aria-hidden="true"
      className={`ornate-hardware pointer-events-none absolute left-1/2 -translate-x-1/2 z-20 ${
        compact ? 'w-11 h-3' : 'w-14 h-3.5'
      } ${position === 'top' ? '-top-[7px]' : '-bottom-[7px]'}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4D3A1A" />
          <stop offset="50%" stopColor="#D4B475" />
          <stop offset="100%" stopColor="#4D3A1A" />
        </linearGradient>
      </defs>
      {/* Horizontal tapered brass wings */}
      <path
        d="M2 8 L22 5.2 L32 1.2 L42 5.2 L62 8 L42 10.8 L32 14.8 L22 10.8 Z"
        fill={`url(#${gradId})`}
        stroke="#2E210C"
        strokeWidth="0.9"
      />
      {/* Faceted center jewel */}
      <polygon points="32,3.2 37.5,8 32,12.8 26.5,8" fill="#E6D3B3" stroke="#4D3A1A" strokeWidth="0.8" />
      <polygon points="32,3.2 37.5,8 32,8" fill="#F6EBCE" fillOpacity="0.8" />
      <circle cx="17" cy="8" r="1.2" fill="#D4B475" />
      <circle cx="47" cy="8" r="1.2" fill="#D4B475" />
    </svg>
  );
};

export const OrnateCornerHardware: React.FC<OrnateCornerHardwareProps> = ({
  variant = 'card',
  showDiamonds,
}) => {
  const sizeClass =
    variant === 'hero'
      ? 'w-7 h-7 sm:w-8 sm:h-8'
      : variant === 'compact'
      ? 'w-3.5 h-3.5'
      : 'w-5 h-5 sm:w-6 sm:h-6';

  const renderDiamonds = showDiamonds ?? variant !== 'compact';

  return (
    <>
      <CornerBracketSvg position="tl" sizeClass={sizeClass} />
      <CornerBracketSvg position="tr" sizeClass={sizeClass} />
      <CornerBracketSvg position="bl" sizeClass={sizeClass} />
      <CornerBracketSvg position="br" sizeClass={sizeClass} />
      {renderDiamonds && (
        <>
          <CenterDiamondFinial position="top" compact={variant === 'card'} />
          <CenterDiamondFinial position="bottom" compact={variant === 'card'} />
        </>
      )}
    </>
  );
};

export const HeaderCenterDiamond: React.FC<{ activeTheme: AppThemeId }> = ({ activeTheme }) => {
  if (activeTheme === 'cyber-blue') return null;
  return <CenterDiamondFinial position="bottom" compact />;
};

export const HeaderCrestLogo: React.FC<{ activeTheme: AppThemeId }> = ({ activeTheme }) => {
  const gradId = `crest-gold-${useId().replace(/:/g, '')}`;
  if (activeTheme === 'cyber-blue') {
    return <Brain className="h-5 w-5 shrink-0" style={{ color: 'var(--accent-primary)' }} />;
  }

  return (
    <svg
      viewBox="0 0 36 36"
      aria-hidden="true"
      className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 drop-shadow-[0_0_6px_rgba(212,175,106,0.35)]"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F4DC9F" />
          <stop offset="55%" stopColor="#C59F54" />
          <stop offset="100%" stopColor="#7C5C23" />
        </linearGradient>
      </defs>
      {/* Coiled dragon ring */}
      <path
        d="M18 3.5 C10 3.5 4.2 9.8 4.2 18 C4.2 26 10.4 32.5 18 32.5 C25.6 32.5 31.5 26.8 31.8 19.2"
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Dragon crest head & horns at upper right */}
      <path
        d="M20.5 2.5 L26 4.8 L30.2 3.2 L28.5 7.5 L31.2 10.5 L26.5 10.2 L24 7.5 Z"
        fill={`url(#${gradId})`}
      />
      <path
        d="M6.8 12.5 L3.8 10.2 L5.8 15.2 M7.2 24.5 L4.5 27.2 L9 27.5"
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Brain core inside crest */}
      <path
        d="M17.4 10.8 C14.5 10.8 12.4 13 12.4 15.5 C11.4 16.3 11.2 18 12.2 19.2 C11.8 21.4 13.4 23.8 15.8 24.2 C16.7 24.3 17.4 23.8 17.4 22.8 Z"
        fill="none"
        stroke="#E8C984"
        strokeWidth="1.25"
      />
      <path
        d="M18.6 10.8 C21.5 10.8 23.6 13 23.6 15.5 C24.6 16.3 24.8 18 23.8 19.2 C24.2 21.4 22.6 23.8 20.2 24.2 C19.3 24.3 18.6 23.8 18.6 22.8 Z"
        fill="none"
        stroke="#E8C984"
        strokeWidth="1.25"
      />
      <path
        d="M14.2 15.6 Q15.8 14.5 16.8 16.4 M14 19.6 Q15.6 18.5 16.8 20.4 M21.8 15.6 Q20.2 14.5 19.2 16.4 M22 19.6 Q20.4 18.5 19.2 20.4"
        fill="none"
        stroke="#C59F54"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const HeaderStarFlourish: React.FC<{ activeTheme: AppThemeId }> = ({ activeTheme }) => {
  if (activeTheme === 'cyber-blue') return null;
  return (
    <svg
      viewBox="0 0 18 18"
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0 inline-block ml-0.5 text-[#E8C984]"
    >
      <path
        d="M9 1 L10.9 7.1 L17 9 L10.9 10.9 L9 17 L7.1 10.9 L1 9 L7.1 7.1 Z"
        fill="currentColor"
      />
    </svg>
  );
};

interface NinjaDragonBackdropProps {
  activeTheme: AppThemeId;
  showSeal?: boolean;
  variant?: 'hero' | 'subtle' | 'modal';
}

const DRAGON_SEAL_STORAGE_KEY = 'msb_dragon_seal_scroll_v1';

const DRAGON_SECRET_SCROLLS = [
  {
    title: 'First Scroll · The Quiet Gate',
    maxim: 'A calm mind cuts sharper than a hurried blade.',
    note: 'You found the hidden seal. Like the seven stations of Forge Tower, mastery comes from cooling first—then acting with zero noise.',
  },
  {
    title: 'Second Scroll · Unseen Roots',
    maxim: 'Name the fear once, and it loses its throne.',
    note: 'What stays vague steals your focus. One honest word brings clarity back into your hands.',
  },
  {
    title: 'Third Scroll · Small Stone, Lasting Mark',
    maxim: 'One real step before nightfall outweighs ten grand vows.',
    note: 'Even the dragon starts from a single spark. Lock one tiny move, do it cleanly, and let momentum carry the rest.',
  },
];

function playDragonChime(): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [392.0, 493.88, 587.33, 783.99]; // Warm G major pentatonic-ish chord
    const now = ctx.currentTime;
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.08 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 1.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 1.2);
    });
    window.setTimeout(() => {
      ctx.close().catch(() => undefined);
    }, 1700);
  } catch {
    // Audio optional — fail silently when blocked or unavailable
  }
}

function readStoredScrollIndex(): number {
  try {
    const raw = window.localStorage.getItem(DRAGON_SEAL_STORAGE_KEY);
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export const NinjaDragonBackdrop: React.FC<NinjaDragonBackdropProps> = ({
  activeTheme,
  showSeal = false,
  variant = 'hero',
}) => {
  const [dragonImgError, setDragonImgError] = useState(false);
  const [sealImgError, setSealImgError] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const [secretOpen, setSecretOpen] = useState(false);
  const [manualOpen, setManualOpen] = useState(false);
  const [scrollIndex, setScrollIndex] = useState<number>(0);
  const [unlocks, setUnlocks] = useState<number>(() => readStoredScrollIndex());
  const resetTimerRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const holdTriggeredRef = useRef<boolean>(false);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);

  const clearHoldTimer = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    pointerStartRef.current = null;
  };

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
      if (holdTimerRef.current !== null) window.clearTimeout(holdTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!secretOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSecretOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [secretOpen]);

  // Strictly only rendered in Ninja Black (Red & Gold); never in Cyber Blue or Gilded Ronin
  if (activeTheme !== 'ninja-black') return null;

  const isHero = variant === 'hero';
  const isModal = variant === 'modal';

  const handleSealPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    clearHoldTimer();
    holdTriggeredRef.current = false;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
    holdTimerRef.current = window.setTimeout(() => {
      holdTriggeredRef.current = true;
      pointerStartRef.current = null;
      holdTimerRef.current = null;
      if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
      setTapCount(0);
      playDragonChime();
      setManualOpen(true);
    }, SEAL_HOLD_MS);
  };

  const handleSealPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!pointerStartRef.current) return;
    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;
    if (Math.hypot(dx, dy) > SEAL_DRAG_THRESHOLD_PX) {
      clearHoldTimer();
    }
  };

  const handleSealTap = () => {
    if (holdTriggeredRef.current) {
      holdTriggeredRef.current = false;
      return;
    }
    if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);

    const next = tapCount + 1;
    if (next >= 7) {
      setTapCount(0);
      const nextUnlock = unlocks + 1;
      const idx = unlocks % DRAGON_SECRET_SCROLLS.length;
      setScrollIndex(idx);
      setUnlocks(nextUnlock);
      try {
        window.localStorage.setItem(DRAGON_SEAL_STORAGE_KEY, String(nextUnlock));
      } catch {
        // Ignore storage errors in private browsing
      }
      playDragonChime();
      setSecretOpen(true);
      return;
    }

    setTapCount(next);
    resetTimerRef.current = window.setTimeout(() => setTapCount(0), 3500);
  };

  const activeScroll = DRAGON_SECRET_SCROLLS[scrollIndex % DRAGON_SECRET_SCROLLS.length];

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] z-0"
      >
        {/* Rising Gold Dragon Watermark along right edge */}
        {!dragonImgError ? (
          <img
            src={dragonWatermarkImg}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setDragonImgError(true)}
            className={`absolute select-none object-contain mix-blend-screen ${
              isHero
                ? 'right-[-18px] sm:right-[-6px] bottom-[-18px] h-[94%] w-48 sm:w-64 opacity-[0.34]'
                : isModal
                ? 'right-[-20px] top-12 h-52 w-44 opacity-[0.26]'
                : 'right-[-14px] bottom-[-18px] h-40 w-40 opacity-[0.14]'
            }`}
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse at 65% 52%, rgba(0,0,0,1) 35%, rgba(0,0,0,0.65) 68%, rgba(0,0,0,0) 96%)',
              maskImage:
                'radial-gradient(ellipse at 65% 52%, rgba(0,0,0,1) 35%, rgba(0,0,0,0.65) 68%, rgba(0,0,0,0) 96%)',
            }}
          />
        ) : (
          <svg
            viewBox="0 0 180 220"
            className={`absolute right-0 bottom-0 opacity-20 ${
              isHero ? 'h-56 w-44' : 'h-36 w-32'
            }`}
          >
            <path
              d="M145 205 C95 180 150 140 108 108 C72 80 135 55 112 22 C132 28 148 45 142 64 C168 92 122 122 152 155"
              fill="none"
              stroke="#D4AF6A"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>

      {/* Upper-Right Interactive Circular Calligraphic Gold Dragon Medallion Seal (Hero only, silent until 7th tap or 7s hold) */}
      {showSeal && (
        <button
          type="button"
          onClick={handleSealTap}
          onPointerDown={handleSealPointerDown}
          onPointerMove={handleSealPointerMove}
          onPointerUp={clearHoldTimer}
          onPointerLeave={clearHoldTimer}
          onPointerCancel={clearHoldTimer}
          onContextMenu={(e) => e.preventDefault()}
          aria-label="Auspicious dragon medallion seal"
          className="absolute right-3.5 top-3 sm:right-5 sm:top-4 z-20 h-16 w-16 sm:h-20 sm:w-20 rounded-full flex items-center justify-center cursor-default select-none touch-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D4AF6A]/70"
          style={{
            background:
              'radial-gradient(circle, rgba(212,175,106,0.16) 0%, rgba(74,18,21,0.08) 65%, transparent 78%)',
            WebkitTouchCallout: 'none',
          }}
        >
          {!sealImgError ? (
            <img
              src={dragonSealImg}
              alt=""
              draggable={false}
              referrerPolicy="no-referrer"
              onError={() => setSealImgError(true)}
              className="h-full w-full rounded-full object-contain mix-blend-screen opacity-90 select-none"
              style={{
                WebkitMaskImage:
                  'radial-gradient(circle, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 96%)',
                maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 96%)',
              }}
            />
          ) : (
            <svg viewBox="0 0 80 80" className="h-full w-full opacity-75">
              <circle
                cx="40"
                cy="40"
                r="32"
                fill="none"
                stroke="#D4AF6A"
                strokeWidth="2.5"
                strokeDasharray="18 5 10 4"
              />
              <circle cx="40" cy="40" r="24" fill="none" stroke="#B8924A" strokeWidth="1" />
            </svg>
          )}
        </button>
      )}

      {/* Secret Modal unlocked after 7 taps */}
      {secretOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dragon-seal-secret-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setSecretOpen(false)}
          >
            <div
              className="relative w-full max-w-md rounded-xl border border-[#B8924A]/60 bg-[#120B0B] p-6 sm:p-7 text-center shadow-2xl space-y-5 overflow-hidden"
              style={{
                boxShadow:
                  '0 0 0 1px rgba(212,175,106,0.18) inset, 0 24px 80px rgba(0,0,0,0.78), 0 0 60px rgba(122,26,31,0.35)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <OrnateCornerHardware variant="card" />
              <button
                type="button"
                onClick={() => setSecretOpen(false)}
                aria-label="Close secret scroll"
                className="absolute right-3.5 top-3.5 z-10 rounded-full border border-[#6E5630]/60 bg-[#1B1210] p-1.5 text-[#D8C5A0] hover:border-[#D4AF6A] hover:text-[#F5E7C6] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative z-10 flex flex-col items-center space-y-4">
                <div
                  className="h-28 w-28 sm:h-32 sm:w-32 rounded-full flex items-center justify-center p-1"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(212,175,106,0.28) 0%, rgba(122,26,31,0.22) 55%, transparent 78%)',
                  }}
                >
                  {!sealImgError && (
                    <img
                      src={dragonSealImg}
                      alt="Auspicious dragon medallion seal"
                      className="h-full w-full rounded-full object-contain mix-blend-screen select-none"
                    />
                  )}
                </div>

                <div className="space-y-1">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
                    Seventh Seal Awakened · 龍祥
                  </div>
                  <h3
                    id="dragon-seal-secret-title"
                    className="font-editorial text-2xl font-semibold text-[#F6ECDC]"
                  >
                    {activeScroll.title}
                  </h3>
                </div>

                <div className="w-full rounded-lg border border-[#6E5630]/60 bg-[#1A1110]/90 px-4 py-3.5 space-y-1.5">
                  <p className="font-editorial text-lg italic text-[#EED59F]">
                    "{activeScroll.maxim}"
                  </p>
                  <p className="text-xs leading-relaxed text-[#C9B9A4]">
                    {activeScroll.note}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-[#B8A58C]">
                  <span>
                    <strong className="text-[#E6C987]">龍</strong> dragon
                  </span>
                  <span className="text-[#6E5630]">·</span>
                  <span>
                    <strong className="text-[#E6C987]">祥</strong> good fortune
                  </span>
                  <span className="text-[#6E5630]">·</span>
                  <span>
                    Scroll {(scrollIndex % DRAGON_SECRET_SCROLLS.length) + 1} of{' '}
                    {DRAGON_SECRET_SCROLLS.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSecretOpen(false)}
                  className="rounded-md border border-[#B8924A] bg-[#7A1A1F]/40 px-5 py-2 text-xs font-semibold text-[#F5E7C6] hover:bg-[#7A1A1F]/65 transition-colors"
                >
                  Seal It Back Away
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Hidden Complete v17 Manual (Fool Edition) — silently unlocked after holding seal for 7 seconds */}
      {manualOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <Suspense
            fallback={
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0908] text-xs text-[#D4AF6A]">
                Opening archive...
              </div>
            }
          >
            <SecretV17ManualModal onClose={() => setManualOpen(false)} />
          </Suspense>,
          document.body
        )}
    </>
  );
};
