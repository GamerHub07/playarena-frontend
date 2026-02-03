import { Metadata } from 'next';
import PokerClient from './PokerClient';

export const metadata: Metadata = {
  title: 'Play Poker Online - Free Texas Hold\'em Multiplayer | VersusArenas',
  description: 'Join the table and play Poker online with friends for free. Texas Hold\'em style, bluff your way to victory, and win chips. No real money, just fun multiplayer poker.',
  keywords: ['poker online', 'play poker with friends', 'texas holdem free', 'multiplayer poker', 'free card games', 'online poker', 'chips', 'versus arenas poker'],
  openGraph: {
    title: 'Play Poker Online - Free Multiplayer Texas Hold\'em',
    description: 'All in! Play Poker online with friends for free now.',
    images: ['/games/poker1.png'],
  },
};

export default function PokerPage() {
  return <PokerClient />;
}
