import React, { useState, useEffect, useCallback } from 'react';
import { HubPage } from './pages/HubPage';
import { AnimalsDebugPage } from './pages/AnimalsDebugPage';
import TrainGame from './games/TrainGame';
import JungleGame from './games/JungleGame';
import RocketGame from './games/RocketGame';
import { GAMES, GameRouteId } from './games/registry';
import { setSoundEnabled, stopRainSound, preloadAnimalSounds } from './utils/audio';

type ActiveRoute = 'hub' | 'animals-debug' | GameRouteId;

function parseHashRoute(hash: string): ActiveRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (cleaned === 'train') return 'train';
  if (cleaned === 'jungle') return 'jungle';
  if (cleaned === 'rocket') return 'rocket';
  if (cleaned === 'animals') return 'animals-debug';
  return 'hub';
}

function emojiFaviconUrl(emoji: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${emoji}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function setPageFavicon(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.type = 'image/svg+xml';
  link.href = href;
}

const STORAGE_KEY_SOUND = 'kiddo_games_sound_enabled';
const STORAGE_KEY_NIGHT = 'kiddo_games_night_mode';
const STORAGE_KEY_RAIN = 'kiddo_games_is_raining';

function loadBoolSetting(key: string, defaultValue: boolean): boolean {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = window.localStorage.getItem(key);
      if (raw === 'true') return true;
      if (raw === 'false') return false;
    }
  } catch {
    // ignore storage errors
  }
  return defaultValue;
}

function saveBoolSetting(key: string, value: boolean) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, String(value));
    }
  } catch {
    // ignore storage errors
  }
}

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>(() =>
    typeof window !== 'undefined' ? parseHashRoute(window.location.hash) : 'hub'
  );
  const [soundOn, setSoundOn] = useState<boolean>(() =>
    loadBoolSetting(STORAGE_KEY_SOUND, true)
  );
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isNightMode, setIsNightMode] = useState<boolean>(() =>
    loadBoolSetting(STORAGE_KEY_NIGHT, false)
  );
  const [isRaining, setIsRaining] = useState<boolean>(() =>
    loadBoolSetting(STORAGE_KEY_RAIN, false)
  );

  // Sync audio mute state on mount and whenever toggled
  useEffect(() => {
    setSoundEnabled(soundOn);
    if (!soundOn) {
      stopRainSound();
    }
    saveBoolSetting(STORAGE_KEY_SOUND, soundOn);
  }, [soundOn]);

  useEffect(() => {
    saveBoolSetting(STORAGE_KEY_NIGHT, isNightMode);
  }, [isNightMode]);

  useEffect(() => {
    if (!isRaining) {
      stopRainSound();
    }
    saveBoolSetting(STORAGE_KEY_RAIN, isRaining);
  }, [isRaining]);

  // Preload animal sounds once for all games
  useEffect(() => {
    preloadAnimalSounds();
    return () => {
      stopRainSound();
    };
  }, []);

  // Sync route with browser hash (supports Back/Forward and direct URLs on GitHub Pages)
  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update document title and favicon per active page
  useEffect(() => {
    if (route === 'hub') {
      document.title = 'Kiddo Games - Train, Jungle, Rocket & More';
      setPageFavicon(emojiFaviconUrl('🎈'));
    } else if (route === 'animals-debug') {
      document.title = 'Animals Debug Gallery - Kiddo Games';
      setPageFavicon(emojiFaviconUrl('🐾'));
    } else {
      const found = GAMES.find((g) => g.id === route);
      document.title = found ? found.pageTitle : 'Kiddo Games';
      setPageFavicon(found ? emojiFaviconUrl(found.emoji) : emojiFaviconUrl('🎈'));
    }
  }, [route]);

  // Track fullscreen changes
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const navigate = useCallback((next: ActiveRoute) => {
    const nextHash =
      next === 'hub' ? '#/' : next === 'animals-debug' ? '#/animals' : `#/${next}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(next);
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      setSoundEnabled(next);
      return next;
    });
  }, []);

  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  }, []);

  const handleToggleNightMode = useCallback(() => {
    setIsNightMode((prev) => !prev);
  }, []);

  const handleToggleRain = useCallback(() => {
    setIsRaining((prev) => !prev);
  }, []);

  if (route === 'train') {
    return (
      <TrainGame
        soundEnabled={soundOn}
        onToggleSound={handleToggleSound}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        isNightMode={isNightMode}
        onToggleNightMode={handleToggleNightMode}
        isRaining={isRaining}
        onToggleRain={handleToggleRain}
        onBackToHub={() => navigate('hub')}
      />
    );
  }

  if (route === 'jungle') {
    return (
      <JungleGame
        soundEnabled={soundOn}
        onToggleSound={handleToggleSound}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        isNightMode={isNightMode}
        onToggleNightMode={handleToggleNightMode}
        isRaining={isRaining}
        onToggleRain={handleToggleRain}
        onBackToHub={() => navigate('hub')}
      />
    );
  }

  if (route === 'rocket') {
    return (
      <RocketGame
        soundEnabled={soundOn}
        onToggleSound={handleToggleSound}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        isNightMode={isNightMode}
        onToggleNightMode={handleToggleNightMode}
        isRaining={isRaining}
        onToggleRain={handleToggleRain}
        onBackToHub={() => navigate('hub')}
      />
    );
  }

  if (route === 'animals-debug') {
    return <AnimalsDebugPage onBackToHub={() => navigate('hub')} />;
  }

  return (
    <HubPage
      soundEnabled={soundOn}
      onToggleSound={handleToggleSound}
      isFullscreen={isFullscreen}
      onToggleFullscreen={handleToggleFullscreen}
      isNightMode={isNightMode}
      onToggleNightMode={handleToggleNightMode}
      isRaining={isRaining}
      onToggleRain={handleToggleRain}
      onSelectGame={(gameId) => navigate(gameId)}
    />
  );
}
