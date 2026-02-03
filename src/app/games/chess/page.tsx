import { Metadata } from 'next';
import ChessClient from './ChessClient';

export const metadata: Metadata = {
  title: 'Play Chess Online - Free Multiplayer Strategy Game | VersusArenas',
  description: 'Play Chess online with friends or AI for free. Top-rated multiplayer strategy game. Checkmate your opponent in this timeless classic. No download needed.',
  keywords: ['chess online', 'play chess with friends', 'multiplayer chess', 'free chess game', 'strategy games', 'online board games', 'checkmate', 'versus arenas chess'],
  openGraph: {
    title: 'Play Chess Online - Free Multiplayer Strategy Game',
    description: 'Checkmate! Play Chess online with friends for free.',
    images: ['/games/chess2.png'],
  },
};

export default function ChessPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: 'Chess Online',
    description: 'Play Chess online with friends or AI for free. Top-rated multiplayer strategy game.',
    genre: ['Board Game', 'Strategy Game'],
    playMode: 'MultiPlayer',
    applicationCategory: 'Game',
    operatingSystem: 'Any',
    url: 'https://versusarenas.in/games/chess',
    image: 'https://versusarenas.in/games/chess2.png',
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
        name: 'Is this Chess game free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, playing Chess on VersusArenas is completely free.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do I need to sign up?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No, you can play as a guest without any registration.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I play on my phone?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! Our Chess game is optimized for mobile devices.',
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
      <ChessClient />
    </>
  );
}
