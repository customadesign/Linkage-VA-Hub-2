// "Happy Clients" avatar stacks on the homepage represent the Western/American
// business owners who HIRE the VAs — NOT the VAs themselves. These are
// AI-generated, locally-hosted headshots (see scripts/gen-client-headshots.mjs).
// Diverse mix of ethnicities/genders/ages, photorealistic, tight head-and-shoulders
// framing so faces read clearly at the 30-34px circle sizes they render at.

export interface HappyClient {
  avatar: string;
}

export const happyClients: HappyClient[] = [
  { avatar: '/images/clients/client-1.webp' },
  { avatar: '/images/clients/client-2.webp' },
  { avatar: '/images/clients/client-3.webp' },
  { avatar: '/images/clients/client-4.webp' },
  { avatar: '/images/clients/client-5.webp' },
  { avatar: '/images/clients/client-6.webp' },
];
