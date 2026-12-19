import React, { useEffect, useState } from 'react';
import { Check, Palette, Star, X } from 'lucide-react';
import type { AppThemeId } from '../types/cos';
import {
  CenterDiamondFinial,
  NinjaDragonBackdrop,
  OrnateCornerHardware,
} from './OrnateFrame';

interface ThemeOption {
  id: AppThemeId;
  name: string;
  badge?: string;
  description: string;
  cardBg: string;
  cardBorder: string;
  selectedBorder: string;
  checkBg: string;
  checkColor: string;
  preview: {
    shellBg: string;
    shellBorder: string;
    topBarBg: string;
    tabActiveBg: string;
    tabActiveText: string;
    tabInactiveText: string;
    starColor: string;
    trackBg: string;
    fillGradient: string;
    knobBg: string;
    tabLabels: [string, string];
  };
}

const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'cyber-blue',
    name: 'Classic Cyber Blue',
    description: 'Default dark mode with high-contrast cyan accents',
    cardBg: 'linear-gradient(155deg, #132136 0%, #0D1726 100%)',
    cardBorder: 'rgba(100, 116, 139, 0.5)',
    selectedBorder: '#38BDF8',
    checkBg: '#38BDF8',
    checkColor: '#020617',
    preview: {
      shellBg: '#09121E',
      shellBorder: '#334155',
      topBarBg: '#111E33',
      tabActiveBg: 'rgba(56, 189, 248, 0.2)',
      tabActiveText: '#7DD3FC',
      tabInactiveText: '#64748B',
      starColor: '#38BDF8',
      trackBg: '#1E293B',
      fillGradient: 'linear-gradient(90deg, #0EA5E9 0%, #38BDF8 100%)',
      knobBg: '#BAE6FD',
      tabLabels: ['Chapters', 'Drills'],
    },
  },
  {
    id: 'ninja-black',
    name: 'Ninja Black (Red & Gold)',
    badge: 'POPULAR',
    description: 'Gothic dark fantasy with crimson lacquer, antique gold, and metal bevels',
    cardBg: 'linear-gradient(155deg, #4A1215 0%, #370C0F 55%, #240709 100%)',
    cardBorder: 'rgba(184, 146, 74, 0.55)',
    selectedBorder: '#D4AF6A',
    checkBg: 'linear-gradient(180deg, #E8C984 0%, #B8924A 100%)',
    checkColor: '#1E080A',
    preview: {
      shellBg: '#14090A',
      shellBorder: '#B8924A',
      topBarBg: '#3B0E11',
      tabActiveBg: 'rgba(184, 146, 74, 0.22)',
      tabActiveText: '#F2EAE0',
      tabInactiveText: '#BFA992',
      starColor: '#D4AF6A',
      trackBg: '#1D0A0B',
      fillGradient: 'linear-gradient(90deg, #8B1E24 0%, #D4AF6A 100%)',
      knobBg: '#E7C882',
      tabLabels: ['Manual', 'Forge'],
    },
  },
  {
    id: 'gilded-ronin',
    name: 'Gilded Ronin',
    description: 'Monochrome dark charcoal with antique gold borders',
    cardBg: 'linear-gradient(155deg, #211F1B 0%, #161411 100%)',
    cardBorder: 'rgba(140, 107, 45, 0.52)',
    selectedBorder: '#C5A059',
    checkBg: 'linear-gradient(180deg, #DFBE7B 0%, #A9833C 100%)',
    checkColor: '#141311',
    preview: {
      shellBg: '#12110F',
      shellBorder: '#8C6B2D',
      topBarBg: '#1E1B16',
      tabActiveBg: 'rgba(197, 160, 89, 0.18)',
      tabActiveText: '#ECD095',
      tabInactiveText: '#9A8E7A',
      starColor: '#C5A059',
      trackBg: '#191713',
      fillGradient: 'linear-gradient(90deg, #7C6028 0%, #C5A059 100%)',
      knobBg: '#E7C882',
      tabLabels: ['Manual', 'Palaces'],
    },
  },
];

interface ThemeSwitcherModalProps {
  open: boolean;
  currentTheme: AppThemeId;
  onClose: () => void;
  onApplyTheme: (theme: AppThemeId) => void;
}

export const ThemeSwitcherModal: React.FC<ThemeSwitcherModalProps> = ({
  open,
  currentTheme,
  onClose,
  onApplyTheme,
}) => {
  const [draftTheme, setDraftTheme] = useState<AppThemeId>(currentTheme);

  useEffect(() => {
    if (open) {
      setDraftTheme(currentTheme);
    }
  }, [currentTheme, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, open]);

  if (!open) return null;

  const isOrnate = draftTheme !== 'cyber-blue' || currentTheme !== 'cyber-blue';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Appearance and Themes"
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-4"
    >
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className="relative z-10 flex w-full max-h-[92vh] sm:max-w-lg flex-col rounded-t-2xl sm:rounded-xl animate-panel-reveal"
        style={{
          background: 'var(--bg-surface)',
          border: '1.5px solid var(--border-frame-strong)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.78)',
        }}
      >
        <OrnateCornerHardware variant="hero" />

        <div className="relative flex flex-col max-h-[92vh] rounded-[inherit] overflow-hidden">
          {/* Top Ornate / Header Bar */}
          <div
            className="relative flex items-center justify-between px-5 py-3.5 z-10"
            style={{
              background: 'var(--bg-header)',
              borderBottom: '1px solid var(--border-frame)',
            }}
          >
            <div className="flex items-center gap-2">
              <Palette className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
              <h2
                className="font-editorial text-sm sm:text-base font-semibold tracking-wider uppercase"
                style={{ color: 'var(--text-primary)' }}
              >
                Appearance &amp; Themes
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Appearance & Themes"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors"
              style={{
                background: 'var(--bg-canvas)',
                borderColor: 'var(--border-frame)',
                color: 'var(--text-secondary)',
              }}
            >
              <X className="h-4 w-4" />
            </button>

            {isOrnate && <CenterDiamondFinial position="bottom" compact />}
          </div>

          {/* Body */}
          <div className="relative flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-4">
            <NinjaDragonBackdrop
              activeTheme={draftTheme === 'ninja-black' || currentTheme === 'ninja-black' ? 'ninja-black' : 'cyber-blue'}
              variant="modal"
            />
            <div className="relative z-10 text-center space-y-0.5">
              <h3
                className="font-editorial text-xl sm:text-2xl font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                Select Theme
              </h3>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                Customize your interface aesthetic
              </p>
            </div>

            <div className="relative z-10 space-y-3" role="radiogroup" aria-label="Interface Theme">
              {THEME_OPTIONS.map((opt) => {
                const selected = draftTheme === opt.id;
                const isDarkFantasy = opt.id !== 'cyber-blue';

                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setDraftTheme(opt.id)}
                    className={`relative w-full text-left rounded-xl p-3.5 sm:p-4 transition-all flex items-center gap-3.5 sm:gap-4 ${
                      isDarkFantasy ? 'theme-corner-bevels' : ''
                    }`}
                    style={{
                      background: opt.cardBg,
                      border: `${selected ? '2px' : '1px'} solid ${
                        selected ? opt.selectedBorder : opt.cardBorder
                      }`,
                      boxShadow: selected
                        ? `0 0 0 1px ${opt.selectedBorder}40, 0 12px 28px rgba(0, 0, 0, 0.5)`
                        : '0 6px 16px rgba(0, 0, 0, 0.35)',
                    }}
                  >
                    {isDarkFantasy && <OrnateCornerHardware variant="compact" />}
                  {/* Mini UI Preview Thumbnail */}
                  <div
                    aria-hidden="true"
                    className="w-24 sm:w-28 shrink-0 rounded-lg p-2 space-y-2 select-none"
                    style={{
                      background: opt.preview.shellBg,
                      border: `1.5px solid ${opt.preview.shellBorder}`,
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
                    }}
                  >
                    {/* Tiny device header */}
                    <div
                      className="flex items-center justify-between rounded px-1.5 py-1"
                      style={{ background: opt.preview.topBarBg }}
                    >
                      <span
                        className="h-1.5 w-6 rounded-full opacity-75"
                        style={{ background: opt.preview.starColor }}
                      />
                      <span
                        className="h-1.5 w-2 rounded-full opacity-55"
                        style={{ background: opt.preview.tabInactiveText }}
                      />
                    </div>

                    {/* Mini tabs */}
                    <div className="grid grid-cols-2 gap-1 text-[11px] font-semibold leading-none">
                      <span
                        className="rounded px-1 py-1 text-center truncate"
                        style={{
                          background: opt.preview.tabActiveBg,
                          color: opt.preview.tabActiveText,
                          border: `1px solid ${opt.preview.shellBorder}`,
                        }}
                      >
                        {opt.preview.tabLabels[0]}
                      </span>
                      <span
                        className="rounded px-1 py-1 text-center truncate"
                        style={{ color: opt.preview.tabInactiveText }}
                      >
                        {opt.preview.tabLabels[1]}
                      </span>
                    </div>

                    {/* Mini stars + progress bar */}
                    <div className="space-y-1.5 pt-0.5">
                      <div className="flex items-center gap-0.5">
                        {[0, 1, 2].map((idx) => (
                          <Star
                            key={idx}
                            className="h-2.5 w-2.5 fill-current"
                            style={{ color: opt.preview.starColor }}
                          />
                        ))}
                      </div>
                      <div
                        className="relative h-1.5 w-full rounded-full overflow-visible"
                        style={{ background: opt.preview.trackBg }}
                      >
                        <div
                          className="h-full w-2/3 rounded-full"
                          style={{ background: opt.preview.fillGradient }}
                        />
                        <span
                          className="absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full shadow"
                          style={{ background: opt.preview.knobBg }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="min-w-0 flex-1 space-y-1">
                    {opt.badge && (
                      <div className="inline-block rounded border border-[#B8924A]/65 bg-[#3A2710]/75 px-2 py-0.5 text-[11px] font-bold tracking-wider uppercase text-[#E8C984]">
                        {opt.badge}
                      </div>
                    )}
                    <div
                      className="text-sm sm:text-base font-semibold leading-snug"
                      style={{
                        color: opt.id === 'cyber-blue' ? '#F1F5F9' : '#F2EAE0',
                        fontFamily:
                          opt.id === 'cyber-blue'
                            ? '"Plus Jakarta Sans", sans-serif'
                            : '"Cinzel", Georgia, serif',
                      }}
                    >
                      {opt.name}
                    </div>
                    <p
                      className="text-xs leading-relaxed"
                      style={{
                        color: opt.id === 'cyber-blue' ? '#CBD5E1' : '#BFA992',
                      }}
                    >
                      {opt.description}
                    </p>
                  </div>

                  {/* Selection Indicator Circle */}
                  <div
                    className="h-6 w-6 shrink-0 rounded-full flex items-center justify-center transition-all"
                    style={{
                      background: selected ? opt.checkBg : 'transparent',
                      border: selected
                        ? '1px solid transparent'
                        : `1.5px solid ${opt.cardBorder}`,
                      color: selected ? opt.checkColor : 'transparent',
                    }}
                  >
                    {selected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Apply CTA */}
        <div
          className="px-5 py-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom))] flex items-center justify-center"
          style={{
            background: 'var(--bg-header)',
            borderTop: '1px solid var(--border-frame)',
          }}
        >
          <button
            type="button"
            onClick={() => {
              onApplyTheme(draftTheme);
              onClose();
            }}
            className={`theme-btn-primary relative min-h-[46px] w-full sm:w-auto sm:min-w-[240px] rounded-lg px-6 py-2.5 text-sm font-semibold tracking-wide transition-all whitespace-nowrap ${
              isOrnate ? 'font-editorial uppercase' : ''
            }`}
          >
            {isOrnate && <OrnateCornerHardware variant="compact" />}
            <span>Apply Theme</span>
          </button>
        </div>
        </div>
      </div>
    </div>
  );
};
