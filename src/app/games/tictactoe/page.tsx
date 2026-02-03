import { Metadata } from 'next';
import TicTacToeClient from './TicTacToeClient';

export const metadata: Metadata = {
  title: 'Play Tic Tac Toe Online - Free 2 Player XO Game | VersusArenas',
  description: 'The classic game of X and O (Zero Kata). Play Tic Tac Toe online for free with friends or AI. Simple, quick, and fun 2-player game. No download required.',
  keywords: ['tic tac toe', 'play tic tac toe online', 'xo game', 'zero kata', '2 player games', 'free online games', 'play with friends', 'simple games'],
  openGraph: {
    title: 'Play Tic Tac Toe Online - Free 2 Player Game',
    description: 'X or O? Play Tic Tac Toe online with friends for free.',
    images: ['/games/tictactoe.png'],
  },
};

export default function TicTacToePage() {
  return <TicTacToeClient />;
}
