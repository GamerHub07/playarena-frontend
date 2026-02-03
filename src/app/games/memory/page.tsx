import { Metadata } from 'next';
import MemoryClient from './MemoryClient';

export const metadata: Metadata = {
  title: 'Play Memory Flip - Free Card Matching Game | VersusArenas',
  description: 'Test your memory with Memory Flip. Match pairs of cards, improve your concentration, and beat your high score. Free online memory game for all ages.',
  keywords: ['memory game', 'card matching', 'brain training', 'concentration game', 'flip cards', 'free online games', 'puzzle games', 'kids games'],
  openGraph: {
    title: 'Play Memory Flip Online - Free Brain Game',
    description: 'Test your memory and match the cards in this free game!',
    images: ['/games/memory1.png'],
  },
};

export default function MemoryPage() {
  return <MemoryClient />;
}
