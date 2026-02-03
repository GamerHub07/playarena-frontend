import { Metadata } from 'next';
import LudoClient from './LudoClient';

export const metadata: Metadata = {
  title: 'Play Ludo Online - Free Multiplayer Board Game | VersusArenas',
  description: 'Play Ludo online with friends for free! The classic multiplayer board game of strategy and luck. Roll the dice and race to the finish. No download required.',
  keywords: ['ludo online', 'play ludo with friends', 'multiplayer ludo', 'free board games', 'online dice game', 'ludo star', 'versus arenas ludo'],
  openGraph: {
    title: 'Play Ludo Online - Free Multiplayer Board Game',
    description: 'Join the fun! Play Ludo online with friends instantly for free.',
    images: ['/games/ludo3.png'],
  },
};

export default function LudoPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: 'Ludo Online',
    description: 'Play Ludo online with friends for free! The classic multiplayer board game of strategy and luck.',
    genre: ['Board Game', 'Dice Game', 'Family Game'],
    playMode: 'MultiPlayer',
    applicationCategory: 'Game',
    operatingSystem: 'Any',
    url: 'https://versusarenas.in/games/ludo',
    image: 'https://versusarenas.in/games/ludo3.png',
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
        name: 'How do I play Ludo online with friends?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Simply click "Create Room" to get a unique room code. Share this code with your friends, and they can join by clicking "Join Room" and entering the code.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is this Ludo game free to play?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! VersusArenas Ludo is completely free to play. No registration, no downloads, no hidden fees.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I play Ludo on my phone?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Absolutely! Our Ludo game works on any device with a web browser - smartphones, tablets, laptops, and desktops.',
        },
      },
      {
        '@type': 'Question',
        name: 'How many players can play Ludo?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'You can play Ludo with 2, 3, or 4 players.',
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
      <LudoClient />
    </>
  );
}
