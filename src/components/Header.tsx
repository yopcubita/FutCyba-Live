import { useState } from 'react';
import { User } from 'firebase/auth';
import { 
  Radio, 
  Wifi, 
  WifiOff, 
  User as UserIcon, 
  LogIn, 
  Shield, 
  Flame,
  Globe,
  Trophy,
  Newspaper,
  CalendarDays,
  Wallet,
  Settings,
  Coins,
  CreditCard
} from 'lucide-react';
import { Match, UserWallet } from '../types';

interface HeaderProps {
  user: User | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  dataSaverMode: boolean;
  setDataSaverMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  onOpenAuth: () => void;
  onOpenProfile: () => void;
  onOpenWallet: () => void;
  wallet: UserWallet;
  liveMatches: Match[];
  onSelectMatch: (match: Match) => void;
  isRadioPlaying: boolean;
  onToggleRadio: () => void;
  onlineCount: number;
}

export function Header({
  user,
  activeTab,
  setActiveTab,
  dataSaverMode,
  setDataSaverMode,
  onOpenAuth,
  onOpenProfile,
  onOpenWallet,
  wallet,
  liveMatches,
  onSelectMatch,
  isRadioPlaying,
  onToggleRadio,
  onlineCount
}: HeaderProps) {
  const activeLiveCount = liveMatches.filter(m => m.status === 'live').length;

  return (
    <header className="bg-slate-900 text-white sticky top-0 z-30 shadow-md border-b border-slate-800">
      {/* Top Bar / Ticker for Live Games & Active Users */}
      <div className="bg-slate-950 px-4 py-1.5 text-xs border-b border-slate-800 flex items-center justify-between overflow-x-auto gap-4 scrollbar-none">
        
        {/* Live games ticker */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-red-600/90 text-white font-bold text-[10px] uppercase tracking-wider animate-pulse">
            EN VIVO
          </span>
          <span className="text-slate-400 font-medium">Marcadores al momento:</span>
        </div>

        <div className="flex items-center gap-6 overflow-x-auto whitespace-nowrap scrollbar-none py-0.5">
          {liveMatches.map(m => (
            <button
              key={m.id}
              onClick={() => {
                onSelectMatch(m);
                setActiveTab('matches');
              }}
              className="flex items-center gap-2 hover:bg-slate-800/80 px-2 py-0.5 rounded text-xs transition-colors cursor-pointer"
            >
              <span className="text-slate-400 font-mono text-[11px]">{m.currentMinute}'</span>
              <span className="font-semibold text-slate-200">{m.homeTeam.shortName}</span>
              <span className="font-bold text-amber-400">{m.homeTeam.score} - {m.awayTeam.score}</span>
              <span className="font-semibold text-slate-200">{m.awayTeam.shortName}</span>
            </button>
          ))}
        </div>

        {/* Right ticker extras: Online presence & Data saver */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Online count */}
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-bold bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/40">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>{onlineCount} en línea</span>
          </div>

          {/* Data Saver Mode Quick Switch */}
          <button
            onClick={() => setDataSaverMode(prev => !prev)}
            className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-medium border transition-colors ${
              dataSaverMode 
                ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-300 hover:bg-emerald-900/50' 
                : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'
            }`}
            title="Modo ahorro de datos optimizado para conexiones Nauta / Etecsa / Datos móviles"
          >
            {dataSaverMode ? <WifiOff className="w-3.5 h-3.5 text-emerald-400" /> : <Wifi className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{dataSaverMode ? 'Ahorro: ON' : 'Ahorro: OFF'}</span>
          </button>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div 
            onClick={() => setActiveTab('matches')} 
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 via-blue-700 to-blue-900 flex items-center justify-center text-white font-black text-xl shadow-lg border border-white/20 group-hover:scale-105 transition-transform">
              ⚽
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-white">FutCuba</span>
                <span className="text-xs px-1.5 py-0.5 rounded bg-blue-600 font-bold text-white uppercase tracking-wider">
                  LIVE
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">Fútbol en Directo & Apuestas en CUP</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1">
          <button
            onClick={() => setActiveTab('matches')}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'matches'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <CalendarDays className="w-3.5 h-3.5" />
            <span>Partidos</span>
            {activeLiveCount > 0 && (
              <span className="px-1.5 py-0.2 bg-red-500 text-white text-[10px] font-bold rounded-full animate-pulse">
                {activeLiveCount}
              </span>
            )}
          </button>

          {/* BETTING TAB */}
          <button
            onClick={() => setActiveTab('betting')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black transition-all ${
              activeTab === 'betting'
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-md scale-105'
                : 'text-amber-300 hover:bg-slate-800 bg-amber-500/10 border border-amber-500/20'
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-amber-400 fill-current" />
            <span>Casa de Apuestas</span>
          </button>

          <button
            onClick={() => setActiveTab('cuba')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'cuba'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <span>🇨🇺</span>
            <span>Liga Cubana</span>
          </button>

          <button
            onClick={() => setActiveTab('seleccion')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'seleccion'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Shield className="w-3.5 h-3.5 text-amber-400" />
            <span>Selección</span>
          </button>

          <button
            onClick={() => setActiveTab('standings')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'standings'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Posiciones</span>
          </button>

          <button
            onClick={() => setActiveTab('news')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'news'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Newspaper className="w-3.5 h-3.5" />
            <span>Noticias</span>
          </button>

          {/* ADMIN CONSOLE TAB */}
          <button
            onClick={() => setActiveTab('admin')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'admin'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-purple-300 hover:bg-slate-800 bg-purple-950/40 border border-purple-800/30'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Consola Admin</span>
          </button>
        </nav>

        {/* Right Actions: Wallet & Profile & Radio */}
        <div className="flex items-center gap-2.5">
          
          {/* User Wallet Pill Button */}
          {user && (
            <button
              onClick={onOpenWallet}
              className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-bold transition-all group"
              title="Abrir Billetera / Recargar CUP o USDT"
            >
              <div className="w-6 h-6 rounded-lg bg-emerald-600/30 text-emerald-400 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Wallet className="w-3.5 h-3.5" />
              </div>
              <div className="text-left leading-tight hidden sm:block">
                <span className="font-mono text-emerald-400 font-black block text-xs">
                  ${wallet.cup.toLocaleString()} <span className="text-[10px] font-sans text-slate-300 font-normal">CUP</span>
                </span>
                <span className="text-[10px] text-blue-300 font-mono">
                  ${wallet.usdt} USDT
                </span>
              </div>
            </button>
          )}

          {/* Radio Button */}
          <button
            onClick={onToggleRadio}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
              isRadioPlaying
                ? 'bg-red-600 border-red-500 text-white shadow-lg shadow-red-900/40 animate-pulse'
                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
            }`}
            title="Narración en audio y ambiente de estadio en vivo"
          >
            <Radio className="w-3.5 h-3.5" />
            <span className="hidden sm:inline-block">Radio</span>
          </button>

          {/* User Profile / Auth */}
          {user ? (
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-medium transition-all"
            >
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || 'Usuario'}
                  className="w-6 h-6 rounded-full object-cover border border-slate-600"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs">
                  {user.displayName?.[0] || user.email?.[0]?.toUpperCase() || 'U'}
                </div>
              )}
              <span className="hidden md:inline-block max-w-[100px] truncate text-slate-200">
                {user.displayName || user.email?.split('@')[0]}
              </span>
            </button>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-md transition-all active:scale-95"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Entrar</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Navigation Tabs Bar */}
      <div className="lg:hidden flex items-center justify-between px-3 py-2 bg-slate-950 border-t border-slate-800 text-xs overflow-x-auto gap-2 scrollbar-none">
        <button
          onClick={() => setActiveTab('matches')}
          className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap ${
            activeTab === 'matches' ? 'bg-blue-600 text-white' : 'text-slate-400'
          }`}
        >
          ⚽ Partidos
        </button>

        <button
          onClick={() => setActiveTab('betting')}
          className={`px-3 py-1.5 rounded-lg font-black whitespace-nowrap flex items-center gap-1 ${
            activeTab === 'betting' ? 'bg-amber-500 text-slate-950 font-black' : 'text-amber-400 bg-amber-500/10'
          }`}
        >
          <Flame className="w-3 h-3 fill-current" />
          <span>Apuestas</span>
        </button>

        <button
          onClick={() => setActiveTab('cuba')}
          className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap ${
            activeTab === 'cuba' ? 'bg-blue-600 text-white' : 'text-slate-400'
          }`}
        >
          🇨🇺 Cuba
        </button>

        <button
          onClick={() => setActiveTab('seleccion')}
          className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap ${
            activeTab === 'seleccion' ? 'bg-blue-600 text-white' : 'text-slate-400'
          }`}
        >
          🦁 Selección
        </button>

        <button
          onClick={() => setActiveTab('standings')}
          className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap ${
            activeTab === 'standings' ? 'bg-blue-600 text-white' : 'text-slate-400'
          }`}
        >
          📊 Tablas
        </button>

        <button
          onClick={() => setActiveTab('news')}
          className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap ${
            activeTab === 'news' ? 'bg-blue-600 text-white' : 'text-slate-400'
          }`}
        >
          📰 Noticias
        </button>

        <button
          onClick={() => setActiveTab('admin')}
          className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap ${
            activeTab === 'admin' ? 'bg-purple-600 text-white' : 'text-purple-400'
          }`}
        >
          ⚙️ Admin
        </button>
      </div>
    </header>
  );
}
