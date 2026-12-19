import React, { useState } from 'react';
import { Brain } from 'lucide-react';
import dragonSealImg from '../assets/images/ninja_dragon_seal_1797592575059.jpg';
import dragonWatermarkImg from '../assets/images/ninja_dragon_watermark_1797592575089.jpg';
import type { AppThemeId } from '../types/cos';

interface OrnateCornerHardwareProps {
  variant?: 'hero' | 'card' | 'compact';
  showDiamonds?: boolean;
}

const CornerBracketSvg: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  sizeClass: string;
}> = ({ position, sizeClass }) => {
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
        <linearGradient id={`brass-corner-${position}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D4B475" />
          <stop offset="48%" stopColor="#A68446" />
          <stop offset="100%" stopColor="#4D3A1A" />
        </linearGradient>
      </defs>
      {/* Stepped beveled corner L-plate */}
      <path
        d="M1 24 V6 L6 1 H24 V4.5 H7.5 L4.5 7.5 V24 Z"
        fill={`url(#brass-corner-${position})`}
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
}> = ({ position, compact = false }) => (
  <svg
    viewBox="0 0 64 16"
    aria-hidden="true"
    className={`ornate-hardware pointer-events-none absolute left-1/2 -translate-x-1/2 z-20 ${
      compact ? 'w-11 h-3' : 'w-14 h-3.5'
    } ${position === 'top' ? '-top-[7px]' : '-bottom-[7px]'}`}
  >
    <defs>
      <linearGradient id={`diamond-plate-${position}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#4D3A1A" />
        <stop offset="50%" stopColor="#D4B475" />
        <stop offset="100%" stopColor="#4D3A1A" />
      </linearGradient>
    </defs>
    {/* Horizontal tapered brass wings */}
    <path
      d="M2 8 L22 5.2 L32 1.2 L42 5.2 L62 8 L42 10.8 L32 14.8 L22 10.8 Z"
      fill={`url(#diamond-plate-${position})`}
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
        <linearGradient id="crest-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F4DC9F" />
          <stop offset="55%" stopColor="#C59F54" />
          <stop offset="100%" stopColor="#7C5C23" />
        </linearGradient>
      </defs>
      {/* Coiled dragon ring */}
      <path
        d="M18 3.5 C10 3.5 4.2 9.8 4.2 18 C4.2 26 10.4 32.5 18 32.5 C25.6 32.5 31.5 26.8 31.8 19.2"
        fill="none"
        stroke="url(#crest-gold)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Dragon crest head & horns at upper right */}
      <path
        d="M20.5 2.5 L26 4.8 L30.2 3.2 L28.5 7.5 L31.2 10.5 L26.5 10.2 L24 7.5 Z"
        fill="url(#crest-gold)"
      />
      <path
        d="M6.8 12.5 L3.8 10.2 L5.8 15.2 M7.2 24.5 L4.5 27.2 L9 27.5"
        fill="none"
        stroke="url(#crest-gold)"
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

export const NinjaDragonBackdrop: React.FC<NinjaDragonBackdropProps> = ({
  activeTheme,
  showSeal = false,
  variant = 'hero',
}) => {
  const [dragonImgError, setDragonImgError] = useState(false);
  const [sealImgError, setSealImgError] = useState(false);

  // Strictly only rendered in Ninja Black (Red & Gold); never in Cyber Blue or Gilded Ronin
  if (activeTheme !== 'ninja-black') return null;

  const isHero = variant === 'hero';
  const isModal = variant === 'modal';

  return (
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

      {/* Upper-Right Circular Calligraphic Gold Dragon Medallion Seal (Hero only) */}
      {showSeal && (
        <div
          className="absolute right-3.5 top-3 sm:right-5 sm:top-4 h-16 w-16 sm:h-20 sm:w-20 rounded-full flex items-center justify-center"
          style={{
            background:
              'radial-gradient(circle, rgba(212,175,106,0.16) 0%, rgba(74,18,21,0.08) 65%, transparent 78%)',
          }}
        >
          {!sealImgError ? (
            <img
              src={dragonSealImg}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setSealImgError(true)}
              className="h-full w-full rounded-full object-contain mix-blend-screen opacity-90"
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
        </div>
      )}
    </div>
  );
};
