import React, { useState, useEffect } from 'react';
import { Home, Volume2, X, Sun, Moon } from 'lucide-react';
import { ANIMAL_LIST } from '../data/animals';
import { AnimalData } from '../types';
import { AnimalFigure } from '../components/AnimalFigure';
import { playAnimalSound, getAudioContext } from '../utils/audio';

interface AnimalsDebugPageProps {
  onBackToHub: () => void;
}

interface SelectedPreview {
  animal: AnimalData;
  variant: 'cart' | 'full';
}

export const AnimalsDebugPage: React.FC<AnimalsDebugPageProps> = ({ onBackToHub }) => {
  const [selected, setSelected] = useState<SelectedPreview | null>(null);
  const [darkBg, setDarkBg] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelected(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handlePlaySound = (e: React.MouseEvent, animal: AnimalData) => {
    e.stopPropagation();
    getAudioContext();
    playAnimalSound(animal.soundType, animal.soundUrl, animal.id);
  };

  return (
    <div
      className={`h-screen w-screen overflow-y-auto transition-colors duration-300 ${
        darkBg ? 'bg-slate-900 text-slate-100' : 'bg-slate-100 text-slate-900'
      }`}
    >
      {/* Header */}
      <header
        className={`sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 py-3 backdrop-blur-md border-b shadow-sm ${
          darkBg
            ? 'bg-slate-900/90 border-slate-700'
            : 'bg-white/90 border-slate-200'
        }`}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToHub}
            title="Back to Games Hub"
            className={`p-2 rounded-xl border transition-all active:scale-95 ${
              darkBg
                ? 'border-slate-600 bg-slate-800 hover:bg-slate-700 text-slate-100'
                : 'border-slate-300 bg-slate-50 hover:bg-slate-200 text-slate-800'
            }`}
          >
            <Home className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-lg sm:text-xl font-black font-['Fredoka'] leading-tight">
              Animals Debug Gallery ({ANIMAL_LIST.length})
            </h1>
            <p className={`text-xs ${darkBg ? 'text-slate-400' : 'text-slate-500'}`}>
              Click any half-body or full-body rendering to enlarge it.
            </p>
          </div>
        </div>

        <button
          onClick={() => setDarkBg((d) => !d)}
          title={darkBg ? 'Switch to light background' : 'Switch to dark background'}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
            darkBg
              ? 'border-slate-600 bg-slate-800 hover:bg-slate-700 text-amber-300'
              : 'border-slate-300 bg-white hover:bg-slate-100 text-slate-700'
          }`}
        >
          {darkBg ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          <span>{darkBg ? 'Light BG' : 'Dark BG'}</span>
        </button>
      </header>

      {/* Animals List */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-3">
        {ANIMAL_LIST.map((animal, idx) => (
          <div
            key={animal.id}
            className={`rounded-2xl border p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              darkBg
                ? 'bg-slate-800/80 border-slate-700'
                : 'bg-white border-slate-200'
            }`}
          >
            {/* Animal Metadata */}
            <div className="flex items-center gap-3 min-w-[180px]">
              <span
                className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md ${
                  darkBg ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'
                }`}
              >
                #{String(idx + 1).padStart(2, '0')}
              </span>
              <div>
                <div className="font-['Fredoka'] font-bold text-lg leading-tight">
                  {animal.name}
                </div>
                <div className={`text-xs font-mono ${darkBg ? 'text-slate-400' : 'text-slate-500'}`}>
                  {animal.id}
                </div>
              </div>
              <button
                onClick={(e) => handlePlaySound(e, animal)}
                title={`Play ${animal.name} sound`}
                className={`ml-auto sm:ml-2 p-2 rounded-lg border transition-colors ${
                  darkBg
                    ? 'border-slate-600 bg-slate-700 hover:bg-slate-600 text-slate-200'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
                }`}
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            {/* Side-by-side Half Body & Full Body */}
            <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
              {/* Half Body (cart) */}
              <button
                onClick={() => setSelected({ animal, variant: 'cart' })}
                title={`Enlarge ${animal.name} (Half body)`}
                className={`group flex flex-col items-center p-2.5 rounded-xl border-2 transition-all cursor-zoom-in ${
                  darkBg
                    ? 'border-slate-700 bg-slate-900/60 hover:border-amber-400'
                    : 'border-slate-200 bg-slate-50 hover:border-amber-400'
                }`}
              >
                <div className="relative w-32 h-32 flex items-center justify-center">
                  {/* Subtle cart-rim guide at ~74% down */}
                  <div className="pointer-events-none absolute inset-x-0 top-[74%] border-t border-dashed border-amber-400/70" />
                  <AnimalFigure
                    id={animal.id}
                    variant="cart"
                    className="!w-32 !h-32 !animate-none"
                  />
                </div>
                <span
                  className={`mt-1 text-[11px] font-bold uppercase tracking-wider ${
                    darkBg ? 'text-amber-300' : 'text-amber-700'
                  }`}
                >
                  Half Body (Cart)
                </span>
              </button>

              {/* Full Body (full) */}
              <button
                onClick={() => setSelected({ animal, variant: 'full' })}
                title={`Enlarge ${animal.name} (Full body)`}
                className={`group flex flex-col items-center p-2.5 rounded-xl border-2 transition-all cursor-zoom-in ${
                  darkBg
                    ? 'border-slate-700 bg-slate-900/60 hover:border-emerald-400'
                    : 'border-slate-200 bg-slate-50 hover:border-emerald-400'
                }`}
              >
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <AnimalFigure
                    id={animal.id}
                    variant="full"
                    className="!w-32 !h-32 !animate-none"
                  />
                </div>
                <span
                  className={`mt-1 text-[11px] font-bold uppercase tracking-wider ${
                    darkBg ? 'text-emerald-300' : 'text-emerald-700'
                  }`}
                >
                  Full Body
                </span>
              </button>
            </div>
          </div>
        ))}
      </main>

      {/* Enlarged Lightbox Modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-lg rounded-3xl border-2 shadow-2xl p-6 flex flex-col items-center ${
              darkBg
                ? 'bg-slate-800 border-slate-600 text-slate-100'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <button
              onClick={() => setSelected(null)}
              title="Close (Esc)"
              className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${
                darkBg ? 'hover:bg-slate-700 text-slate-300' : 'hover:bg-slate-100 text-slate-600'
              }`}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-2">
              <h2 className="text-2xl font-black font-['Fredoka']">{selected.animal.name}</h2>
              <p className={`text-xs font-mono ${darkBg ? 'text-slate-400' : 'text-slate-500'}`}>
                {selected.animal.id} · {selected.variant === 'cart' ? 'Half Body (Cart)' : 'Full Body'}
              </p>
            </div>

            {/* Enlarged Animal Render */}
            <div
              className={`relative w-80 h-80 sm:w-96 sm:h-96 rounded-2xl border flex items-center justify-center my-3 ${
                darkBg
                  ? 'bg-slate-900 border-slate-700'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              {selected.variant === 'cart' && (
                <div className="pointer-events-none absolute inset-x-4 top-[74%] border-t-2 border-dashed border-amber-400/80" />
              )}
              <AnimalFigure
                id={selected.animal.id}
                variant={selected.variant}
                className="!w-72 !h-72 sm:!w-80 sm:!h-80 !animate-none"
              />
            </div>

            {/* Controls inside modal */}
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => setSelected({ ...selected, variant: 'cart' })}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  selected.variant === 'cart'
                    ? 'bg-amber-500 border-amber-500 text-white'
                    : darkBg
                    ? 'border-slate-600 text-slate-200 hover:bg-slate-700'
                    : 'border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                Half Body
              </button>
              <button
                onClick={() => setSelected({ ...selected, variant: 'full' })}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  selected.variant === 'full'
                    ? 'bg-emerald-500 border-emerald-500 text-white'
                    : darkBg
                    ? 'border-slate-600 text-slate-200 hover:bg-slate-700'
                    : 'border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                Full Body
              </button>
              <button
                onClick={(e) => handlePlaySound(e, selected.animal)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold border border-sky-400 bg-sky-500 hover:bg-sky-600 text-white transition-all"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Sound
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
