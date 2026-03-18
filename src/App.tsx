/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Home, 
  Users, 
  Recycle, 
  TrendingUp, 
  Wallet as WalletIcon, 
  Menu, 
  Bell, 
  ChevronRight, 
  ArrowLeft, 
  Star, 
  ShieldCheck, 
  Trophy, 
  Plus, 
  Nfc,
  Search,
  Heart,
  Timer,
  Verified,
  ArrowLeftRight,
  Camera,
  Send,
  X,
  Store
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Screen, Tier } from './types';
import { MOCK_USER, RANKINGS, BRANDS, NFTS, EVENTS, ADS } from './constants';

// --- Components ---

const BottomNav = ({ activeScreen, onScreenChange }: { activeScreen: Screen, onScreenChange: (s: Screen) => void }) => {
  const navItems: { id: Screen; label: string; icon: React.ElementType }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'community', label: 'Communauté', icon: Users },
    { id: 'second-hand', label: 'Seconde Main', icon: Recycle },
    { id: 'reinvest', label: 'Réinvestir', icon: TrendingUp },
    { id: 'wallet', label: 'Wallet', icon: WalletIcon },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface-dark border-t border-primary/20 px-4 pb-6 pt-3 flex justify-between items-center z-50 backdrop-blur-lg">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onScreenChange(item.id)}
          className={`flex flex-col items-center gap-1 transition-colors ${
            activeScreen === item.id ? 'text-primary' : 'text-slate-500 hover:text-primary'
          }`}
        >
          <item.icon size={24} fill={activeScreen === item.id ? 'currentColor' : 'none'} />
          <span className="text-[10px] font-medium uppercase tracking-tighter">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

const Header = ({ title, showBack, onBack, showMenu, showNotifications }: { 
  title: string; 
  showBack?: boolean; 
  onBack?: () => void;
  showMenu?: boolean;
  showNotifications?: boolean;
}) => {
  return (
    <header className="sticky top-0 z-50 flex items-center bg-background-dark/80 backdrop-blur-md p-4 border-b border-primary/10 justify-between">
      {showBack ? (
        <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full hover:bg-primary/10 transition-colors">
          <ArrowLeft size={24} />
        </button>
      ) : showMenu ? (
        <button className="size-10 flex items-center justify-center">
          <Menu size={24} />
        </button>
      ) : <div className="size-10" />}

      <h1 className="text-lg font-extrabold leading-tight tracking-tight flex-1 text-center uppercase">
        {title.includes(' ') ? (
          <>
            {title.split(' ')[0]} <span className="text-primary">{title.split(' ').slice(1).join(' ')}</span>
          </>
        ) : title}
      </h1>

      {showNotifications ? (
        <button className="size-10 flex items-center justify-center relative">
          <Bell size={24} />
          <span className="absolute top-2 right-2 flex h-2 w-2 rounded-full bg-primary"></span>
        </button>
      ) : <div className="size-10" />}
    </header>
  );
};

// --- Screens ---

const HomeScreen = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 space-y-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-12 rounded-full border-2 border-primary overflow-hidden">
            <img src={MOCK_USER.avatar} alt={MOCK_USER.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div>
            <h2 className="text-lg font-bold leading-none">{MOCK_USER.name}</h2>
            <p className="text-xs text-primary font-semibold uppercase tracking-wider">Level {MOCK_USER.level} | {MOCK_USER.tier} CARDHOLDER</p>
          </div>
        </div>
        <button className="p-2 rounded-full hover:bg-white/10">
          <Bell size={24} />
        </button>
      </div>

      <div className="relative group">
        <div className="absolute -inset-0.5 bg-primary rounded-xl blur opacity-30 group-hover:opacity-50 transition"></div>
        <div className="relative nft-gradient aspect-[2/1] w-full rounded-xl p-6 flex flex-col justify-between border border-white/10 glow-red overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-20">
            <Store size={80} className="rotate-12" />
          </div>
          <div className="flex justify-between items-start z-10">
            <div className="flex flex-col">
              <span className="text-gold font-bold tracking-widest text-xs uppercase">West-Up Rare Card</span>
              <span className="text-white font-black text-2xl italic tracking-tighter uppercase">WEST-UP</span>
            </div>
            <Nfc size={32} className="text-gold" />
          </div>
          <div className="z-10">
            <p className="text-white/60 text-[10px] font-mono mb-1">MEMBERSHIP ID</p>
            <div className="flex justify-between items-end">
              <p className="text-gold font-mono text-sm tracking-widest">{MOCK_USER.membershipId}</p>
              <div className="text-right">
                <p className="text-white/40 text-[8px] uppercase">Validated status</p>
                <p className="text-white font-bold text-xs uppercase">{MOCK_USER.tier} TIER</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-surface-dark rounded-xl p-4 border border-primary/20">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Mon Wallet (Westies)</p>
            <div className="flex items-center gap-2 mt-1">
              <div className="size-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-white font-bold">W</span>
              </div>
              <h2 className="text-3xl font-black text-slate-100">{MOCK_USER.balance.toLocaleString()} <span className="text-primary">W</span></h2>
            </div>
          </div>
          <button className="bg-primary/10 hover:bg-primary/20 p-2 rounded-lg text-primary transition-colors">
            <Plus size={24} />
          </button>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400 uppercase">XP Progress</span>
            <span className="text-slate-100 font-semibold uppercase">{(MOCK_USER.nextTierXp - MOCK_USER.xp).toLocaleString()} XP to ULTRA RARE</span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: `${(MOCK_USER.xp / MOCK_USER.nextTierXp) * 100}%` }}></div>
          </div>
          <p className="text-[10px] text-slate-500 italic text-center">Westfield Red Loyalty System Active</p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center py-6 gap-3">
        <button className="size-20 rounded-full bg-primary flex items-center justify-center glow-red ring-4 ring-primary/20 active:scale-95 transition-transform">
          <Nfc size={40} className="text-white" />
        </button>
        <p className="text-sm font-bold text-slate-100 tracking-wide uppercase">Interact via NFC</p>
        <p className="text-xs text-slate-500">Tap your device to a Westfield Terminal</p>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 px-1">Détails Niveaux & Points</h3>
        <div className="grid grid-cols-1 gap-3">
          <div className="flex items-center justify-between p-4 bg-surface-dark rounded-lg border-l-4 border-slate-600">
            <div className="flex items-center gap-3">
              <ShieldCheck size={20} className="text-slate-400" />
              <span className="font-bold text-slate-300">PREMIUM</span>
            </div>
            <span className="text-slate-400 font-mono text-sm">1,000 W</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-primary/10 rounded-lg border-l-4 border-primary">
            <div className="flex items-center gap-3">
              <Star size={20} className="text-primary" />
              <span className="font-bold text-primary">RARE</span>
            </div>
            <span className="text-primary font-mono text-sm font-bold">10,000 W</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-surface-dark rounded-lg border-l-4 border-gold opacity-60">
            <div className="flex items-center gap-3">
              <Trophy size={20} className="text-gold" />
              <span className="font-bold text-gold">ULTRA RARE</span>
            </div>
            <span className="text-gold font-mono text-sm">50,000 W</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const CommunityScreen = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col"
    >
      <Header title="COMMUNAUTÉ WEST-UP" showMenu showNotifications />
      
      <div className="p-4">
        <div className="relative overflow-hidden rounded-xl bg-card-dark min-h-[160px] flex flex-col justify-end group">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
            style={{ 
              backgroundImage: `linear-gradient(0deg, rgba(26, 10, 10, 0.9) 0%, rgba(26, 10, 10, 0.2) 60%), url('https://lh3.googleusercontent.com/aida-public/AB6AXuDdoCkeOtXgJd_PrewJd0lRMI3krQ0VDKxctNturUbDxFH2GpcgKZl56ExiRX4PPjCxBm9jc6fyZqRReGfGrObnwRcg3Jx7dCzBwy6wEFNrr8Ug9eAI4FVUYc1HEL5jMzdzSwpIyy4BmtVFnCvPEfM04gOPix4bMUlDIa2HJlekKTrWC5dEOGF1ym27qH7TFxPUSi6K6kTWRiwO1mTiu_MjZQD6HKKCQX9UjZJgTz8wjrlIl8u8qUx1l8bQHNRvl9Xeqg2bqZ3LLAE')` 
            }}
          />
          <div className="relative p-6">
            <span className="inline-block px-3 py-1 rounded-full bg-primary text-[10px] font-bold tracking-widest text-white uppercase mb-2">Saison 4</span>
            <h2 className="text-white text-3xl font-black leading-none tracking-tight uppercase">
              CLASSEMENT DES <br/>
              <span className="text-primary">"WESTIES"</span>
            </h2>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 px-4 mb-6">
        {RANKINGS.map((entry) => (
          <div 
            key={entry.rank}
            className="flex items-center gap-4 bg-primary/5 border border-primary/10 rounded-xl px-4 min-h-[88px] py-3 justify-between transition-all hover:border-primary/30"
          >
            <div className="flex items-center gap-4">
              <div className="relative">
                <div 
                  className={`bg-center bg-no-repeat aspect-square bg-cover rounded-full h-14 w-14 border-2 ${
                    entry.rank === 1 ? 'border-gold shadow-lg shadow-gold/20' : 
                    entry.rank === 2 ? 'border-slate-400' : 'border-orange-400'
                  }`}
                  style={{ backgroundImage: `url('${entry.avatar}')` }}
                />
                <div className={`absolute -top-1 -left-1 text-background-dark text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center ${
                  entry.rank === 1 ? 'bg-gold' : entry.rank === 2 ? 'bg-slate-400' : 'bg-orange-400'
                }`}>
                  {entry.rank}
                </div>
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-slate-100 text-base font-bold leading-none mb-1 uppercase tracking-tight">{entry.user}</p>
                <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest border ${
                  entry.tier === 'RARE' ? 'bg-gold/20 text-gold border-gold/30' :
                  entry.tier === 'ULTRA RARE' ? 'bg-primary text-white border-primary/30' :
                  'bg-primary/10 text-primary border-primary/30'
                }`}>
                  {entry.tier}
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-lg font-black leading-none tracking-tight ${entry.rank === 1 ? 'text-primary' : 'text-slate-100'}`}>
                {entry.balance.toLocaleString()} <span className="text-xs">W</span>
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="px-4 pb-12">
        <button className="w-full h-14 bg-primary hover:bg-primary/90 text-white rounded-xl font-black text-sm uppercase tracking-widest transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2">
          DÉCOUVREZ VOTRE RANG
          <ChevronRight size={20} />
        </button>
      </div>
    </motion.div>
  );
};

const ReinvestScreen = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col"
    >
      <Header title="RÉINVESTIR" showBack />
      
      <section className="p-4 mt-2">
        <h2 className="text-primary text-xs font-bold tracking-[0.15em] uppercase mb-4">Aidez nos marques partenaires</h2>
        <div className="grid grid-cols-3 gap-4">
          {BRANDS.map((brand) => (
            <div key={brand.name} className="group flex flex-col items-center gap-2">
              <div 
                className="w-full aspect-square bg-card-dark rounded-xl flex items-center justify-center p-4 border border-white/5 hover:border-primary/50 transition-all cursor-pointer bg-center bg-no-repeat bg-[length:60%]" 
                style={{ backgroundImage: `url('${brand.logo}')` }}
              />
              <span className="text-xs font-medium text-slate-400">{brand.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="p-4">
        <div className="relative overflow-hidden rounded-xl bg-card-dark border border-primary/20 shadow-2xl">
          <div className="absolute top-0 right-0 p-3 z-10">
            <WalletIcon size={24} className="text-gold opacity-50" />
          </div>
          <div 
            className="h-32 bg-center bg-cover" 
            style={{ 
              backgroundImage: `linear-gradient(to bottom, transparent, #2a1617), url('https://lh3.googleusercontent.com/aida-public/AB6AXuDjWdWiHLK3mcycy4LQNIZWrIFSvOc-WxeDTzb42XGpcEFINcnj_G5XrV61KRpOJGsQBTezFZrhqAK9-yvs0TZeWWXEkISXpimo5QOcp3tfzT4xWxK0kOGUNtLn6W26kw8OZH-vt-eqtKKGhuIA5NYm3K2iQwGSrTEVs0Q67q0agE2otuYWl2C795JVMlvk-MlY0w8iYmTjTAIhnShocIcR_AmR4AfzkbkSBO2UNIYx6X6ehJXq5nHc_SCtk-_XP4pjoBUc6isiepo')` 
            }}
          />
          <div className="p-5 flex flex-col gap-3">
            <h3 className="text-slate-100 text-xl font-bold leading-tight uppercase">Stake vos Westies pour le Pop-Up Store La Défense</h3>
            <p className="text-slate-400 text-sm font-normal">Soutenez l'ouverture et débloquez des avantages exclusifs, des invitations VIP et des réductions permanentes.</p>
            <div className="flex items-center justify-between mt-2 pt-4 border-t border-white/10">
              <div className="flex flex-col">
                <span className="text-[10px] text-gold uppercase tracking-widest font-bold">Reward Pool</span>
                <span className="text-lg font-bold text-slate-100">50,000 WST</span>
              </div>
              <button className="flex min-w-[120px] cursor-pointer items-center justify-center rounded-lg h-10 px-5 bg-primary hover:bg-primary/90 text-white text-sm font-bold transition-all shadow-lg shadow-primary/20 uppercase tracking-wider">
                Stake Now
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-primary text-xs font-bold tracking-[0.15em] uppercase">Utilisez vos NFT de Digital Twin</h2>
          <div className="size-4 rounded-full border border-slate-500 flex items-center justify-center text-[10px] text-slate-500">i</div>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          {NFTS.map((nft) => (
            <div key={nft.id} className="min-w-[180px] bg-card-dark rounded-xl p-3 border border-white/5">
              <div 
                className="w-full aspect-square rounded-lg bg-background-dark mb-3 relative group bg-cover bg-center" 
                style={{ backgroundImage: `url('${nft.image}')` }}
              >
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
                  <span className="text-xs font-bold text-white bg-primary px-2 py-1 rounded">LIER</span>
                </div>
              </div>
              <p className="text-xs font-bold text-slate-200 truncate">{nft.name}</p>
              <p className="text-[10px] text-gold font-medium">{nft.status}</p>
            </div>
          ))}
          <div className="min-w-[180px] bg-card-dark rounded-xl p-3 border border-white/5 opacity-60">
            <div className="w-full aspect-square rounded-lg bg-background-dark mb-3 flex items-center justify-center border-2 border-dashed border-white/10">
              <Plus size={32} className="text-slate-600" />
            </div>
            <p className="text-xs font-bold text-slate-400 text-center">Importer NFT</p>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const SecondHandScreen = ({ onSellClick }: { onSellClick: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col"
    >
      <header className="sticky top-0 z-50 flex items-center bg-background-dark/95 backdrop-blur-sm p-4 border-b border-primary/20 justify-between">
        <div className="text-primary flex size-10 shrink-0 items-center justify-center">
          <Nfc size={32} />
        </div>
        <h1 className="text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 text-center uppercase">Hublot Seconde Main</h1>
        <div className="flex w-10 items-center justify-end">
          <button className="flex size-10 items-center justify-center rounded-full hover:bg-primary/10 transition-colors">
            <Search size={24} />
          </button>
        </div>
      </header>

      <div className="px-4 py-6">
        <button className="w-full flex items-center justify-between bg-gradient-to-r from-primary to-gold p-4 rounded-xl shadow-lg shadow-primary/20">
          <div className="flex items-center gap-3">
            <Star size={24} className="text-white" />
            <span className="text-white font-bold uppercase tracking-wide">Mes accès prioritaires</span>
          </div>
          <ChevronRight size={24} className="text-white" />
        </button>
      </div>

      <section className="px-4 space-y-4">
        <h2 className="text-slate-100 text-xl font-bold uppercase tracking-tight">Évènements déstockage de marques</h2>
        {EVENTS.map((event) => (
          <div key={event.id} className="flex flex-col overflow-hidden rounded-xl bg-card-dark border border-primary/10 shadow-xl">
            <div 
              className="h-32 w-full bg-slate-800 relative bg-cover bg-center" 
              style={{ backgroundImage: `url('${event.image}')` }}
            >
              {event.isFeatured && (
                <div className="absolute top-3 left-3 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded uppercase">Featured</div>
              )}
            </div>
            <div className="p-4 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-white text-lg font-bold leading-tight uppercase">{event.title}</h3>
                  <p className="text-gold text-sm font-medium">{event.subtitle}</p>
                </div>
                <Verified size={20} className="text-gold" />
              </div>
              <div className="flex items-center gap-2 text-slate-400 text-xs">
                <Timer size={14} />
                <span>24h Prio Access Available</span>
              </div>
              <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-lg transition-colors uppercase text-sm tracking-wider">
                Voir l'évènement
              </button>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-8 px-4">
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-slate-100 text-xl font-bold uppercase tracking-tight">Annonces Utilisateurs</h2>
          <button className="text-primary text-xs font-bold uppercase">Tout voir</button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {ADS.map((ad) => (
            <div key={ad.id} className="flex flex-col gap-2">
              <div 
                className="aspect-square rounded-lg bg-card-dark border border-white/5 overflow-hidden relative bg-cover bg-center" 
                style={{ backgroundImage: `url('${ad.image}')` }}
              >
                <button className="absolute top-2 right-2 size-8 flex items-center justify-center bg-black/40 backdrop-blur-md rounded-full text-white">
                  <Heart size={16} />
                </button>
              </div>
              <div>
                <p className="text-white text-sm font-bold truncate">{ad.title}</p>
                <p className="text-gold text-xs font-bold">{ad.price} €</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="fixed bottom-24 right-4 z-50">
        <button 
          onClick={onSellClick}
          className="size-14 bg-primary rounded-full flex items-center justify-center shadow-2xl shadow-primary/40 text-white active:scale-95 transition-transform"
        >
          <ArrowLeftRight size={24} />
        </button>
      </div>
    </motion.div>
  );
};

const SellScreen = ({ onBack }: { onBack: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      className="flex flex-col min-h-screen bg-background-dark"
    >
      <Header title="METTRE EN VENTE" showBack onBack={onBack} />
      
      <main className="flex-1 overflow-y-auto pb-32 p-4 space-y-8">
        <section>
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded">ÉTAPE 1</span>
            <h2 className="text-slate-100 text-sm font-bold uppercase tracking-wider">Sélectionner un vêtement de votre Digital Dressing</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="group relative flex flex-col gap-3 p-3 rounded-xl bg-primary/5 border-2 border-primary transition-all">
              <div className="absolute top-4 right-4 z-10">
                <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg">SÉLECTIONNÉ</span>
              </div>
              <div className="w-full aspect-square bg-slate-800 rounded-lg overflow-hidden border border-primary/20">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0ORUZLDiX6w-y553MO0VJr_ZeKBTODz8zgGY5B9hHpEAt3y6yPip6lRJxkxfCoRoFEw13Le05xbkuVjqVfB1GhbuksYlNSrl7lWuRB2Da2F1dDyb-nHNp2RDmFK_n1HS-8Og27VoXATP8dqBc81YkuxSBSLU_7CVVYlJF5qjERJESyxLZC4M31eFFGnq8_G095359ShrQzUZhx1TCtZOL0zSJgtoHoMKqVaBMgeATa_oKx0X1DRmGR8HehDYUvtb66FCuvfni_kY" 
                  alt="Lacoste Polo"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="text-slate-100 text-sm font-bold truncate">Lacoste Polo Classic</p>
                <div className="flex justify-between items-center mt-1">
                  <p className="text-primary text-sm font-bold">120 W</p>
                  <span className="text-[10px] font-bold py-0.5 px-2 rounded bg-green-500/20 text-green-500 uppercase">Minted</span>
                </div>
              </div>
            </div>
            <div className="group relative flex flex-col gap-3 p-3 rounded-xl bg-primary/5 border border-transparent hover:border-primary/30 transition-all cursor-pointer">
              <div className="w-full aspect-square bg-slate-800 rounded-lg overflow-hidden border border-primary/5">
                <img 
                  className="w-full h-full object-cover grayscale-[0.5]" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMfB0N6fMawfRN2FRjIXTLkYM_pbxzPs9L74A5zsvyF3lVeVYeT2LMnM_nSBPJKvachrbnDWR0x3smsbGHZzAngiSaZ2bynopFPAPsLtPZ-resLyMr4TqBIywzPGBqYuhP6ZhJK0WibBCFZ94NMF_dTGihx57ZerfuO2cRD2SLc5C4oedCcTDfx6refnhDzaOOvt68f3o-_C0HY-iyILVzcIoSSk3q9OgcFthnCCHjPZtBAANJ26GqHCRqQd9PWcvMlJXIexDfc8Q" 
                  alt="Nike Sneakers"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="text-slate-100 text-sm font-bold truncate">Nike Sneakers Air</p>
                <div className="flex justify-between items-center mt-1">
                  <p className="text-primary text-sm font-bold">250 W</p>
                  <span className="text-[10px] font-bold py-0.5 px-2 rounded bg-orange-500/20 text-orange-500 uppercase">For Resale</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-primary/10 pt-6">
          <div className="flex items-center gap-2 mb-6">
            <span className="bg-slate-500 text-white text-xs font-bold px-2 py-0.5 rounded">ÉTAPE 2</span>
            <h2 className="text-slate-100 text-sm font-bold uppercase tracking-wider">Enregistrer l'annonce</h2>
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Détails de l'article</label>
              <textarea 
                className="w-full bg-primary/5 border border-primary/20 rounded-lg p-4 text-sm focus:ring-2 focus:ring-primary focus:border-transparent min-h-[100px] text-slate-100 outline-none" 
                placeholder="Décrivez votre article (matière, coupe, histoire...)"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Prix de vente (W)</label>
                <div className="relative">
                  <input 
                    className="w-full bg-primary/5 border border-primary/20 rounded-lg p-3 pl-4 text-sm focus:ring-2 focus:ring-primary focus:border-transparent text-slate-100 outline-none" 
                    placeholder="0.00" 
                    type="number"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-primary font-bold">W</span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">État</label>
                <select className="w-full bg-primary/5 border border-primary/20 rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary focus:border-transparent text-slate-100 outline-none appearance-none">
                  <option>Neuf avec étiquette</option>
                  <option>Excellent état</option>
                  <option>Bon état</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Ajouter des photos réelles</label>
              <div className="grid grid-cols-4 gap-2">
                <button className="aspect-square rounded-lg border-2 border-dashed border-primary/30 flex flex-col items-center justify-center gap-1 hover:bg-primary/5 transition-colors group">
                  <Camera size={24} className="text-primary group-hover:scale-110 transition-transform" />
                </button>
                <div className="aspect-square rounded-lg bg-primary/10 overflow-hidden relative">
                  <img 
                    className="w-full h-full object-cover opacity-50" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEAVqPiacYUh1JpjSlojVj4Wo0EpdXubMXbZO57Yfp_4R-nujc_uaV8O5WOOJ1PG3kkvTwWcQIYVFNFxsjXsMuuVYfmQ9M1DcJHgF6BVpx-O3yEWnLq11-rtT8VVUh35vJfEMB-s6VkMdR9iJ9OfotM-XLy3rJ8FX8aSgEx_e3IqGEY1kYMaHgZF4qpjptOsvPAXRU9vQMC1Ey211OLYapDYmjq8fky3a5djYMnISKsq345cUP9QvhR645CamvKtpfotQmllZlLmI" 
                    alt="Preview"
                    referrerPolicy="no-referrer"
                  />
                  <button className="absolute top-1 right-1 bg-black/50 rounded-full p-0.5"><X size={12} /></button>
                </div>
              </div>
              <p className="text-[10px] text-slate-500 italic mt-1">Ajoutez au moins 3 photos pour une meilleure visibilité.</p>
            </div>
            <div className="pt-4">
              <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-transform active:scale-95 uppercase tracking-widest text-sm">
                <span>Publier l'annonce</span>
                <Send size={18} />
              </button>
            </div>
          </div>
        </section>
      </main>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('home');

  const renderScreen = () => {
    switch (activeScreen) {
      case 'home':
        return <HomeScreen />;
      case 'community':
        return <CommunityScreen />;
      case 'reinvest':
        return <ReinvestScreen />;
      case 'second-hand':
        return <SecondHandScreen onSellClick={() => setActiveScreen('sell')} />;
      case 'sell':
        return <SellScreen onBack={() => setActiveScreen('second-hand')} />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-dark">
      <main className="flex-1 pb-24">
        <AnimatePresence mode="wait">
          {renderScreen()}
        </AnimatePresence>
      </main>
      
      {activeScreen !== 'sell' && (
        <BottomNav activeScreen={activeScreen} onScreenChange={setActiveScreen} />
      )}
    </div>
  );
}
