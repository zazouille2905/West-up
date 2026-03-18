export type Tier = 'PREMIUM' | 'RARE' | 'ULTRA RARE';

export interface User {
  id: string;
  name: string;
  avatar: string;
  level: number;
  tier: Tier;
  balance: number;
  xp: number;
  nextTierXp: number;
  membershipId: string;
}

export interface RankingEntry {
  rank: number;
  user: string;
  avatar: string;
  tier: Tier;
  balance: number;
}

export interface Brand {
  name: string;
  logo: string;
}

export interface NFT {
  id: string;
  name: string;
  image: string;
  status: string;
}

export interface Event {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  isFeatured?: boolean;
}

export interface Ad {
  id: string;
  title: string;
  price: number;
  image: string;
}

export type Screen = 'home' | 'community' | 'second-hand' | 'reinvest' | 'wallet' | 'sell';
