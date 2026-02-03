import { Metadata } from 'next';
import CandyClient from './CandyClient';

export const metadata: Metadata = {
  title: 'Play Candy Curse - Free Match 3 Puzzle Game | VersusArenas',
  description: 'Swap and match candies in Candy Curse! A vibrant and exciting match-3 puzzle game. Clear levels, unleash sweet combos, and play for free online.',
  keywords: ['candy curse', 'match 3 game', 'puzzle game', 'play candy game', 'free online games', 'casual games', 'sweet puzzle'],
  openGraph: {
    title: 'Play Candy Curse Online - Free Match 3 Game',
    description: 'Match 3 and win! Play Candy Curse puzzle game for free.',
    images: ['/games/candy1.png'],
  },
};

export default function CandyPage() {
  return <CandyClient />;
}
