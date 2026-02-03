import { Metadata } from 'next';
import Game2048Client from './Game2048Client';

export const metadata: Metadata = {
  title: 'Play 2048 Online - Free Addictive Number Puzzle | VersusArenas',
  description: 'Join the numbers and reach the 2048 tile! Play the classic 2048 puzzle game online for free. Simple, addictive, and fun. Play on mobile or desktop.',
  keywords: ['2048 game', 'play 2048 online', 'number puzzle', 'addictive games', 'math games', 'free online games', 'sliding block puzzle'],
  openGraph: {
    title: 'Play 2048 Online - Free Puzzle Game',
    description: 'Can you reach 2048? Play the addictive puzzle game for free.',
    images: ['/games/2048-.png'],
  },
};

export default function Game2048Page() {
  return <Game2048Client />;
}
