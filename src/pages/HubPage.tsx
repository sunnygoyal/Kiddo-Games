import React from 'react';
import { Volume2, VolumeX, Maximize, Minimize } from 'lucide-react';
import { GAMES, GameRouteId } from '../games/registry';
import { SkyEnvironment } from '../components/SkyEnvironment';

interface HubPageProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  isNightMode: boolean;
  onToggleNightMode: () => void;
  isRaining: boolean;
  onToggleRain: () => void;
  onSelectGame: (gameId: GameRouteId) => void;
}

const AnimatedGameIcon: React.FC<{ id: GameRouteId; emoji: string }> = ({ id, emoji }) => {
  if (id === 'train') {
    return (
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-end justify-center mb-3 select-none">
        {/* Rising steam puffs originating right at the locomotive chimney */}
        <span className="hub-anim-steam-1 opacity-0 pointer-events-none absolute bottom-[52px] sm:bottom-[60px] left-[31%] w-3.5 h-3.5 rounded-full bg-slate-400/90 border border-slate-500/60 shadow-sm" />
        <span className="hub-anim-steam-2 opacity-0 pointer-events-none absolute bottom-[52px] sm:bottom-[60px] left-[32%] w-3 h-3 rounded-full bg-slate-500/75 border border-slate-600/45 shadow-sm" />
        <span className="hub-anim-steam-3 opacity-0 pointer-events-none absolute bottom-[52px] sm:bottom-[60px] left-[30%] w-4 h-4 rounded-full bg-slate-400/85 border border-slate-500/55 shadow-sm" />
        <span className="hub-anim-train inline-block text-6xl sm:text-7xl drop-shadow-lg leading-none">
          {emoji}
        </span>
      </div>
    );
  }

  if (id === 'jungle') {
    return (
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-end justify-center mb-3 select-none">
        {/* Fluttering leaves on hover */}
        <span className="hub-anim-leaf-1 opacity-0 pointer-events-none absolute top-8 left-4 text-lg">
          🍃
        </span>
        <span className="hub-anim-leaf-2 opacity-0 pointer-events-none absolute top-7 right-4 text-lg">
          🍃
        </span>
        <span className="hub-anim-tree inline-block text-6xl sm:text-7xl drop-shadow-lg leading-none">
          {emoji}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-end justify-center mb-3 select-none">
      {/* Trailing rocket smoke puffs on hover */}
      <span className="hub-anim-rsmoke-1 opacity-0 pointer-events-none absolute bottom-3 left-6 w-4 h-4 rounded-full bg-slate-400/90 border border-slate-500/60 shadow-sm" />
      <span className="hub-anim-rsmoke-2 opacity-0 pointer-events-none absolute bottom-5 left-8 w-3.5 h-3.5 rounded-full bg-orange-400/90 border border-orange-500/50 shadow-sm" />
      <span className="hub-anim-rsmoke-3 opacity-0 pointer-events-none absolute bottom-2 left-5 w-5 h-5 rounded-full bg-slate-500/80 border border-slate-600/50 shadow-sm" />
      <span className="hub-anim-rocket inline-block text-6xl sm:text-7xl drop-shadow-lg leading-none">
        {emoji}
      </span>
    </div>
  );
};

export const HubPage: React.FC<HubPageProps> = ({
  soundEnabled,
  onToggleSound,
  isFullscreen,
  onToggleFullscreen,
  isNightMode,
  onToggleNightMode,
  isRaining,
  onToggleRain,
  onSelectGame,
}) => {
  return (
    <div
      className={`relative w-screen h-screen overflow-hidden flex flex-col justify-between select-none transition-colors duration-1000 ${
        isNightMode ? 'bg-[#070B19]' : 'bg-sky-200'
      }`}
    >
      {/* Shared Living Sky Background (Sun/Moon, Rain Clouds & Double-Click Sky Flyers) */}
      <SkyEnvironment
        isNightMode={isNightMode}
        onToggleNightMode={onToggleNightMode}
        isRaining={isRaining}
        onToggleRain={onToggleRain}
      >
        {/* Gentle rolling meadow hills framing the bottom of the picker */}
        <svg
          className="absolute bottom-0 w-full h-40 sm:h-52 z-[2] pointer-events-none transition-colors duration-1000"
          preserveAspectRatio="none"
          viewBox="0 0 1440 220"
        >
          <path
            d="M 0 110 Q 320 40 720 95 Q 1120 150 1440 80 L 1440 220 L 0 220 Z"
            fill={isNightMode ? '#064E3B' : '#4ADE80'}
          />
          <path
            d="M 0 145 Q 380 175 760 130 Q 1140 85 1440 135 L 1440 220 L 0 220 Z"
            fill={isNightMode ? '#04382A' : '#22C55E'}
          />
          <g fill={isNightMode ? '#FDE047' : '#FFFFFF'} opacity="0.85">
            <circle cx="140" cy="180" r="4" />
            <circle cx="380" cy="192" r="3.5" />
            <circle cx="960" cy="185" r="4" />
            <circle cx="1260" cy="176" r="3.5" />
          </g>
        </svg>
      </SkyEnvironment>

      {/* Top Hub Header */}
      <header className="relative z-40 flex items-center justify-between px-3 sm:px-6 py-2.5 bg-white/90 backdrop-blur-md border-b border-amber-200 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-xl sm:text-2xl">🎈</span>
          <span className="text-lg sm:text-2xl font-black tracking-tight text-amber-950 font-['Fredoka']">
            Kiddo Games
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleSound();
            }}
            title={soundEnabled ? 'Mute Sounds' : 'Turn on Sounds'}
            className={`p-2 rounded-xl border transition-all ${
              soundEnabled
                ? 'bg-amber-100 border-amber-300 text-amber-900 hover:bg-amber-200'
                : 'bg-stone-200 border-stone-300 text-stone-500 hover:bg-stone-300'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFullscreen();
            }}
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Toddler Fullscreen'}
            className="p-2 rounded-xl border border-amber-300 bg-amber-500 text-white hover:bg-amber-600 transition-all shadow-sm"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Center Game Picker */}
      <main className="relative z-30 flex-1 flex flex-col items-center justify-center px-4 sm:px-8 pt-12 sm:pt-16 pb-4 overflow-y-auto pointer-events-none">
        <div className="text-center mb-6 sm:mb-9">
          <h1
            className={`text-3xl sm:text-5xl font-black font-['Fredoka'] tracking-tight drop-shadow-md transition-colors duration-700 ${
              isNightMode ? 'text-amber-100' : 'text-amber-950'
            }`}
          >
            Pick a Game to Play!
          </h1>
          <p
            className={`mt-1.5 text-sm sm:text-base font-semibold transition-colors duration-700 ${
              isNightMode ? 'text-sky-200/90' : 'text-sky-950/80'
            }`}
          >
            Tap the sun for day/night, clouds for rain, or double-click the sky!
          </p>
        </div>

        {/* Game Cards Grid (whole tile is the play button) */}
        <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 pointer-events-auto">
          {GAMES.map((game) => (
            <button
              key={game.id}
              onClick={() => onSelectGame(game.id)}
              className={`group relative flex flex-col items-center justify-start text-center px-6 py-7 sm:py-8 rounded-3xl border-4 bg-gradient-to-br ${game.cardGradient} ${game.borderClass} shadow-xl hover:shadow-2xl hover:-translate-y-2 active:scale-[0.97] transition-all duration-200 cursor-pointer backdrop-blur-sm`}
            >
              {/* Transparent animated icon (animates on tile hover) */}
              <AnimatedGameIcon id={game.id} emoji={game.emoji} />

              {/* Title */}
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-['Fredoka'] mb-2">
                {game.title}
              </h2>

              {/* Description */}
              <p className="text-sm sm:text-base text-slate-700 font-medium leading-snug max-w-[270px]">
                {game.subtitle}
              </p>
            </button>
          ))}
        </div>
      </main>

      {/* Subtle Footer Spacer */}
      <footer className="relative z-30 pb-3 text-center pointer-events-none">
        <span className="inline-block px-3 py-1 rounded-full bg-white/70 backdrop-blur-sm text-xs font-bold text-emerald-950/80 shadow-sm">
          More fun games coming soon!
        </span>
      </footer>
    </div>
  );
};
