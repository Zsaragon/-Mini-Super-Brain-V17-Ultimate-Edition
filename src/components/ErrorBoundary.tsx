import React from 'react';
import { Download, RotateCcw, ShieldAlert } from 'lucide-react';
import { getLocalIsoDate } from '../store/useCosStore';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

const STORAGE_KEY = 'msb_v17_cos_state_v1';

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected display error occurred.',
    };
  }

  handleEmergencyExport = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || '{}';
      const blob = new Blob([raw], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mini-super-brain-v17-recovery-${getLocalIsoDate()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      // Fallback silently if storage is blocked
    }
  };

  handleReload = () => {
    this.setState({ hasError: false, message: '' });
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-canvas,#0e0d0c)] text-slate-100 p-6">
        <div className="max-w-md w-full rounded-2xl border border-[var(--border-frame-strong,#b8924a)] bg-[var(--bg-surface,#181512)] p-6 space-y-4 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-300">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-lg font-semibold text-slate-100">
                Something tripped on this screen
              </h1>
              <p className="text-xs text-slate-400">
                Your saved logs, palaces, and settings are still safe in this browser.
              </p>
            </div>
          </div>

          <p className="rounded-md border border-slate-700/70 bg-black/25 px-3 py-2 text-xs text-slate-300 break-words">
            {this.state.message}
          </p>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex flex-1 min-w-[130px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-frame-strong,#b8924a)] bg-[var(--accent-active-bg,#2a2117)] px-4 py-2 text-xs font-semibold text-[var(--accent-active-text,#f2e2bc)] hover:brightness-110 transition"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reload App
            </button>
            <button
              type="button"
              onClick={this.handleEmergencyExport}
              className="inline-flex flex-1 min-w-[130px] items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-transparent px-4 py-2 text-xs font-medium text-slate-200 hover:bg-white/5 transition"
            >
              <Download className="h-3.5 w-3.5" />
              Export Saved Data
            </button>
          </div>
        </div>
      </div>
    );
  }
}
