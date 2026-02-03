import { Metadata } from 'next';
import SnakeLadderClient from './SnakeLadderClient';

export const metadata: Metadata = {
  title: 'Play Snakes and Ladders Online - Free Multiplayer Dice Game | VersusArenas',
  description: 'Climb the ladders and avoid the snakes! Play Snakes & Ladders online with friends for free. The classic fun dice game for all ages. No download needed.',
  keywords: ['snakes and ladders', 'play snakes and ladders online', 'multiplayer dice game', 'free board games', 'kids games online', 'play with friends', 'versus arenas'],
  openGraph: {
    title: 'Play Snakes and Ladders Online - Free Multiplayer Game',
    description: 'Roll the dice! Play Snakes & Ladders with friends for free.',
    images: ['/games/s%26l.png'],
  },
};

export default function SnakeLadderPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: 'Snakes and Ladders Online',
    description: 'Play Snakes & Ladders online with friends for free. The classic fun dice game for all ages.',
    genre: ['Board Game', 'Dice Game', 'Kids Game'],
    playMode: 'MultiPlayer',
    applicationCategory: 'Game',
    operatingSystem: 'Any',
    url: 'https://versusarenas.in/games/snake-ladder',
    image: 'https://versusarenas.in/games/s%26l.png',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
    },
    author: {
      '@type': 'Organization',
      name: 'VersusArenas',
    },
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Is this game free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, Snake & Ladder is completely free to play.',
        },
      },
      {
        '@type': 'Question',
        name: 'How many players can play?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'You can play with 2 to 4 players.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do I need a dice?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No, the game involves a digital dice that rolls automatically.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <SnakeLadderClient />
    </>
  );
}
