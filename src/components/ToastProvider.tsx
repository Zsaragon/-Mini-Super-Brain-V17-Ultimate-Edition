import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Info, RotateCcw, X } from 'lucide-react';

export type ToastTone = 'success' | 'info' | 'warning';

export interface ToastInput {
  tone?: ToastTone;
  title: string;
  detail?: string;
  actionLabel?: string;
  onAction?: () => void;
  durationMs?: number;
}

interface ToastItem extends Required<Pick<ToastInput, 'tone' | 'title' | 'durationMs'>> {
  id: string;
  detail?: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface ToastContextValue {
  showToast: (toast: ToastInput) => string;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return {
      showToast: () => '',
      dismissToast: () => {},
    };
  }
  return ctx;
}

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timersRef = useRef<Map<string, number>>(new Map());
  const pausedRef = useRef<Set<string>>(new Set());

  const dismissToast = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timersRef.current.delete(id);
    }
    pausedRef.current.delete(id);
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const scheduleAutoDismiss = useCallback(
    (id: string, durationMs: number) => {
      const existing = timersRef.current.get(id);
      if (existing !== undefined) {
        window.clearTimeout(existing);
      }
      const timer = window.setTimeout(() => {
        if (!pausedRef.current.has(id)) {
          dismissToast(id);
        }
      }, durationMs);
      timersRef.current.set(id, timer);
    },
    [dismissToast]
  );

  const showToast = useCallback(
    (input: ToastInput): string => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const tone: ToastTone = input.tone || 'info';
      const durationMs = input.durationMs ?? (input.onAction ? 6000 : 3200);
      const item: ToastItem = {
        id,
        tone,
        title: input.title,
        detail: input.detail,
        actionLabel: input.actionLabel,
        onAction: input.onAction,
        durationMs,
      };
      setToasts((prev) => [...prev.slice(-2), item]);
      scheduleAutoDismiss(id, durationMs);
      return id;
    },
    [scheduleAutoDismiss]
  );

  useEffect(() => {
    const map = timersRef.current;
    return () => {
      map.forEach((timer) => window.clearTimeout(timer));
      map.clear();
    };
  }, []);

  const toneStyles: Record<ToastTone, { border: string; icon: React.ReactNode }> = {
    success: {
      border: 'border-emerald-500/45',
      icon: <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />,
    },
    warning: {
      border: 'border-amber-500/45',
      icon: <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0" />,
    },
    info: {
      border: 'border-sky-500/45',
      icon: <Info className="h-4 w-4 text-sky-400 shrink-0" />,
    },
  };

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed bottom-20 left-3 right-3 z-50 flex flex-col gap-2 sm:left-auto sm:bottom-5 sm:right-5 sm:w-96"
      >
        {toasts.map((toast) => {
          const style = toneStyles[toast.tone];
          return (
            <div
              key={toast.id}
              role="status"
              onMouseEnter={() => {
                pausedRef.current.add(toast.id);
              }}
              onMouseLeave={() => {
                pausedRef.current.delete(toast.id);
                scheduleAutoDismiss(toast.id, 2400);
              }}
              className={`pointer-events-auto flex items-center justify-between gap-3 rounded-lg border ${style.border} bg-[var(--bg-surface)] px-3.5 py-2.5 shadow-2xl backdrop-blur-md animate-panel-reveal`}
            >
              <div className="flex min-w-0 items-start gap-2.5">
                <div className="mt-0.5">{style.icon}</div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-100 leading-snug">{toast.title}</div>
                  {toast.detail && (
                    <div className="text-[11px] text-slate-400 truncate mt-0.5">{toast.detail}</div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {toast.onAction && (
                  <button
                    type="button"
                    onClick={() => {
                      toast.onAction?.();
                      dismissToast(toast.id);
                    }}
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-md border border-[var(--border-frame-strong)] bg-[var(--accent-active-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-active-text)] transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>{toast.actionLabel || 'Undo'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => dismissToast(toast.id)}
                  aria-label="Dismiss notification"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};
