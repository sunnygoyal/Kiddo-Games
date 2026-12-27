export type GameRouteId = 'train' | 'jungle' | 'rocket';

export interface GameCatalogItem {
  id: GameRouteId;
  hash: `#/${GameRouteId}`;
  title: string;
  pageTitle: string;
  subtitle: string;
  emoji: string;
  cardGradient: string;
  borderClass: string;
}

/**
 * Central game catalog for the Kiddo Games hub.
 * To add a new game later, append an entry here and mount its component in App.tsx.
 */
export const GAMES: GameCatalogItem[] = [
  {
    id: 'train',
    hash: '#/train',
    title: 'Train Game',
    pageTitle: 'Train Game - Kiddo Games',
    subtitle: 'Build a cheerful steam train with animals, alphabets, or cool vehicles!',
    emoji: '🚂',
    cardGradient: 'from-amber-100/95 via-white to-orange-50/95',
    borderClass: 'border-amber-300 hover:border-amber-500',
  },
  {
    id: 'jungle',
    hash: '#/jungle',
    title: 'Jungle Peek',
    pageTitle: 'Jungle Peek - Kiddo Games',
    subtitle: 'Play peek-a-boo with animals in trees, bushes and lake!',
    emoji: '🌴',
    cardGradient: 'from-emerald-100/95 via-white to-lime-50/95',
    borderClass: 'border-emerald-300 hover:border-emerald-500',
  },
  {
    id: 'rocket',
    hash: '#/rocket',
    title: 'Rocket Launch',
    pageTitle: 'Rocket Launch - Kiddo Games',
    subtitle: 'Blast a rocket across the sky and watch animals float down by parachute!',
    emoji: '🚀',
    cardGradient: 'from-rose-100/95 via-white to-sky-50/95',
    borderClass: 'border-rose-300 hover:border-rose-500',
  },
];
