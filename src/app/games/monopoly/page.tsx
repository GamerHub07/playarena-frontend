import { Metadata } from 'next';
import MonopolyClient from './MonopolyClient';

export const metadata: Metadata = {
  title: 'Play Business (Monopoly) Online - Free Multiplayer Board Game | VersusArenas',
  description: 'Play Business (Monopoly) online for free with friends! The ultimate multiplayer property trading game. Buy properties, bankrupt opponents, and win. No download required.',
  keywords: ['monopoly online', 'business game', 'play with friends', 'multiplayer games', 'free board games', 'online board games', 'trading game', 'versus arenas monopoly'],
  openGraph: {
    title: 'Play Business (Monopoly) Online - Free Multiplayer Game',
    description: 'Build your empire! Play Business (Monopoly) online with friends for free.',
    images: ['/games/business2.png'],
  },
};

export default function MonopolyPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: 'Business (Monopoly) Online',
    description: 'Play Business (Monopoly) online for free with friends! The ultimate multiplayer property trading game.',
    genre: ['Board Game', 'Strategy Game', 'Family Game'],
    playMode: 'MultiPlayer',
    applicationCategory: 'Game',
    operatingSystem: 'Any',
    url: 'https://versusarenas.in/games/monopoly',
    image: 'https://versusarenas.in/games/business2.png',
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
        name: 'Is this Monopoly game free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, our version of the property trading game is completely free to play.',
        },
      },
      {
        '@type': 'Question',
        name: 'How many players can join?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'You can play with 2 to 4 players in a single private room.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does it save my progress?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The game state is maintained as long as the room is active, so you can reconnect if you lose connection.',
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
      <MonopolyClient />
    </>
  );
}
