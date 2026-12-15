import React, { Component, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FDFBF7] text-[#2F2A25] flex items-center justify-center p-6 text-center">
          <div className="max-w-md bg-white rounded-3xl p-6 border border-[#2F2A25]/10 shadow-sm space-y-4">
            <h1 className="font-serif text-xl font-semibold">Festa su Misura</h1>
            <p className="text-sm text-[#6C635B]">
              Si è verificato un imprevisto nel caricamento della pagina. Ricarica per ripristinare
              la boutique.
            </p>
            <button
              type="button"
              onClick={() => {
                try {
                  localStorage.clear();
                } catch {
                  // ignore
                }
                window.location.reload();
              }}
              className="min-h-[44px] px-5 py-2.5 rounded-2xl bg-[#7D9D85] text-[#1A261D] font-bold text-sm cursor-pointer"
            >
              Ricarica l&apos;app
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <React.StrictMode>
      <AppErrorBoundary>
        <App />
      </AppErrorBoundary>
    </React.StrictMode>
  );
}
