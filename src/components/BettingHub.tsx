import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { 
  Trophy, 
  Flame, 
  Coins, 
  Trash2, 
  CheckCircle2, 
  AlertCircle, 
  Wallet, 
  Clock, 
  TrendingUp, 
  ShieldCheck, 
  Sparkles,
  ChevronRight,
  Filter,
  Check
} from 'lucide-react';
import { 
  Match, 
  LeagueType, 
  BetSelection, 
  BetSlip, 
  UserWallet, 
  AdminSettings 
} from '../types';
import { 
  placeBetSlip, 
  subscribeUserBets, 
  subscribeUserWallet, 
  subscribeAdminSettings 
} from '../services/firestoreService';
import { LEAGUES_LIST, DEFAULT_ADMIN_SETTINGS } from '../data/mockFootballData';
import { audioNarrator } from '../services/audioNarration';
import { TeamBadge } from './TeamBadge';

interface BettingHubProps {
  matches: Match[];
  user: User | null;
  onOpenAuth: () => void;
  onOpenWallet: () => void;
  onSelectMatch: (match: Match) => void;
}

export function BettingHub({
  matches,
  user,
  onOpenAuth,
  onOpenWallet,
  onSelectMatch
}: BettingHubProps) {
  const [selectedLeague, setSelectedLeague] = useState<LeagueType>('all');
  const [activeTab, setActiveTab] = useState<'fixtures' | 'my_bets'>('fixtures');

  // Bet Slip state
  const [selections, setSelections] = useState<BetSelection[]>([]);
  const [stakeCurrency, setStakeCurrency] = useState<'CUP' | 'USDT'>('CUP');
  const [stakeAmount, setStakeAmount] = useState<string>('100');
  const [isSubmittingBet, setIsSubmittingBet] = useState<boolean>(false);
  const [betSuccessMessage, setBetSuccessMessage] = useState<string | null>(null);
  const [betErrorMessage, setBetErrorMessage] = useState<string | null>(null);

  // User wallet and bets
  const [wallet, setWallet] = useState<UserWallet>({ cup: 0, usdt: 0 });
  const [userBets, setUserBets] = useState<BetSlip[]>([]);
  const [adminSettings, setAdminSettings] = useState<AdminSettings>(DEFAULT_ADMIN_SETTINGS);

  useEffect(() => {
    const unsubSettings = subscribeAdminSettings((s) => setAdminSettings(s));
    let unsubWallet = () => {};
    let unsubBets = () => {};

    if (user) {
      unsubWallet = subscribeUserWallet(user.uid, (w) => setWallet(w));
      unsubBets = subscribeUserBets(user.uid, (bets) => setUserBets(bets));
    }

    return () => {
      unsubSettings();
      unsubWallet();
      unsubBets();
    };
  }, [user]);

  // Toggle selection on Bet Slip
  const handleToggleSelection = (selection: BetSelection) => {
    setBetErrorMessage(null);
    setSelections((prev) => {
      // If clicking exact same selection, remove it
      const existsExact = prev.some(
        (s) => s.matchId === selection.matchId && s.selection === selection.selection
      );
      if (existsExact) {
        return prev.filter(
          (s) => !(s.matchId === selection.matchId && s.selection === selection.selection)
        );
      }
      // If different selection on same match, replace that match's selection
      const filtered = prev.filter((s) => s.matchId !== selection.matchId);
      return [...filtered, selection];
    });
  };

  const removeSelection = (matchId: string) => {
    setSelections((prev) => prev.filter((s) => s.matchId !== matchId));
  };

  const clearSlip = () => {
    setSelections([]);
    setBetErrorMessage(null);
  };

  // Calculations
  const totalOdds = selections.reduce((acc, curr) => acc * curr.odds, 1);
  const numericStake = parseFloat(stakeAmount) || 0;
  const potentialWin = numericStake * totalOdds;
  const currentAvailableBalance = stakeCurrency === 'CUP' ? wallet.cup : wallet.usdt;
  const minBetRequired = stakeCurrency === 'CUP' ? (adminSettings.minBetCup || 50) : (adminSettings.minBetUsdt || 1);

  // Submit Bet
  const handlePlaceBet = async () => {
    if (!user) {
      onOpenAuth();
      return;
    }

    setBetErrorMessage(null);

    if (selections.length === 0) {
      setBetErrorMessage('Debes seleccionar al menos un pronóstico para apostar.');
      return;
    }

    if (numericStake < minBetRequired) {
      setBetErrorMessage(`La apuesta mínima es de $${minBetRequired} ${stakeCurrency}.`);
      return;
    }

    if (numericStake > currentAvailableBalance) {
      setBetErrorMessage(`Saldo insuficiente. Tienes $${currentAvailableBalance} ${stakeCurrency}. Recarga tu billetera.`);
      return;
    }

    setIsSubmittingBet(true);
    try {
      await placeBetSlip({
        userId: user.uid,
        userName: user.displayName || user.email?.split('@')[0] || 'Apostador',
        userEmail: user.email || '',
        currency: stakeCurrency,
        stake: numericStake,
        totalOdds: parseFloat(totalOdds.toFixed(2)),
        potentialWin: parseFloat(potentialWin.toFixed(2)),
        selections,
        status: 'pending'
      });

      audioNarrator.playWhistleSound();
      setBetSuccessMessage('¡Boleto de apuesta emitido exitosamente!');
      setSelections([]);
      setTimeout(() => {
        setBetSuccessMessage(null);
      }, 4000);
    } catch (err: any) {
      setBetErrorMessage(err.message || 'Error al emitir el boleto.');
    } finally {
      setIsSubmittingBet(false);
    }
  };

  // Filter matches
  const filteredMatches = selectedLeague === 'all'
    ? matches
    : matches.filter((m) => m.leagueId === selectedLeague);

  return (
    <div className="space-y-6">
      
      {/* Top Banner & Wallet Quick Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-5 sm:p-7 text-white shadow-xl border border-blue-900/40 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-400 fill-current" />
                <span>Casa de Apuestas FutCuba</span>
              </span>
              <span className="text-xs text-blue-300">Cuotas Mejoradas</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Apuesta en Tiempo Real en CUP y USDT
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              Campeonato Nacional de Cuba, LaLiga, Premier League, Serie A, Ligue 1, Bundesliga, MLS y Champions. Cobros y pagos directos por Transfermóvil.
            </p>
          </div>

          {/* User Balance & Deposit Button */}
          {user ? (
            <div className="bg-slate-800/90 backdrop-blur-md p-4 rounded-2xl border border-slate-700 flex items-center gap-4 shrink-0">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Tu Saldo Disponible</span>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="text-base font-black font-mono text-emerald-400">
                    ${wallet.cup.toLocaleString()} <span className="text-xs font-sans text-emerald-200">CUP</span>
                  </span>
                  <span className="text-slate-500">|</span>
                  <span className="text-base font-black font-mono text-blue-400">
                    ${wallet.usdt} <span className="text-xs font-sans text-blue-200">USDT</span>
                  </span>
                </div>
              </div>

              <button
                onClick={onOpenWallet}
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md transition-colors"
              >
                <Wallet className="w-4 h-4" />
                <span>Billetera / Recargar</span>
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl text-xs sm:text-sm font-bold shadow-lg flex items-center gap-2 transition-all self-start md:self-auto"
            >
              <Wallet className="w-4 h-4" />
              <span>Iniciar Sesión para Apostar</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Navigation Tabs: Mercados vs Mis Apuestas */}
      <div className="flex items-center justify-between gap-4 flex-wrap border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('fixtures')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'fixtures'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            ⚽ Cartelera de Partidos y Cuotas
          </button>

          <button
            onClick={() => setActiveTab('my_bets')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'my_bets'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Mis Boletos de Apuesta ({userBets.length})</span>
          </button>
        </div>

        <div className="text-xs text-slate-500 font-medium">
          Mínimo: <strong>${adminSettings.minBetCup} CUP</strong> / <strong>${adminSettings.minBetUsdt} USDT</strong>
        </div>
      </div>

      {/* TAB 1: CARTELERA DE PARTIDOS */}
      {activeTab === 'fixtures' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Left 2 Cols: League Selector & Matches List */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* Leagues Scrollable Filter */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {LEAGUES_LIST.map((league) => (
                <button
                  key={league.id}
                  onClick={() => setSelectedLeague(league.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    selectedLeague === league.id
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  <span>{league.flag}</span>
                  <span>{league.shortName}</span>
                </button>
              ))}
            </div>

            {/* Success Alert */}
            {betSuccessMessage && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 shadow-sm animate-bounce">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>{betSuccessMessage}</span>
              </div>
            )}

            {/* Matches List with Odds */}
            <div className="space-y-4">
              {filteredMatches.map((match) => {
                const odds = match.odds || { home: 1.80, draw: 3.20, away: 3.50, over25: 1.85, under25: 1.85 };
                const isSelectedHome = selections.some(
                  (s) => s.matchId === match.id && s.selection === '1'
                );
                const isSelectedDraw = selections.some(
                  (s) => s.matchId === match.id && s.selection === 'X'
                );
                const isSelectedAway = selections.some(
                  (s) => s.matchId === match.id && s.selection === '2'
                );
                const isSelectedOver = selections.some(
                  (s) => s.matchId === match.id && s.selection === 'Over 2.5'
                );
                const isSelectedUnder = selections.some(
                  (s) => s.matchId === match.id && s.selection === 'Under 2.5'
                );

                return (
                  <div
                    key={match.id}
                    className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow space-y-3.5"
                  >
                    {/* Header: League & Status */}
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 text-slate-600 font-bold">
                        <TeamBadge badge={match.leagueBadge} name={match.leagueName} size="xs" />
                        <span>{match.leagueName}</span>
                        <span className="text-slate-400 font-normal">• {match.round}</span>
                      </div>

                      {match.status === 'live' ? (
                        <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 font-black text-[10px] flex items-center gap-1 animate-pulse">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                          EN VIVO {match.currentMinute}'
                        </span>
                      ) : (
                        <span className="text-slate-500 font-medium">
                          {match.date} - {match.time}
                        </span>
                      )}
                    </div>

                    {/* Teams and Scores */}
                    <div className="grid grid-cols-5 items-center gap-2 py-1">
                      {/* Home Team */}
                      <div className="col-span-2 flex items-center gap-2.5">
                        <TeamBadge badge={match.homeTeam.badge} name={match.homeTeam.name} size="md" />
                        <div className="min-w-0">
                          <span className="font-black text-sm text-slate-900 block truncate">
                            {match.homeTeam.name}
                          </span>
                          <span className="text-[10px] text-slate-400">Local</span>
                        </div>
                      </div>

                      {/* Score or VS */}
                      <div className="col-span-1 text-center font-mono font-black text-lg text-slate-900 bg-slate-100 py-1 rounded-xl">
                        {match.status === 'live' || match.status === 'finished' ? (
                          <span>{match.homeTeam.score} - {match.awayTeam.score}</span>
                        ) : (
                          <span className="text-xs text-slate-400 font-sans font-bold">VS</span>
                        )}
                      </div>

                      {/* Away Team */}
                      <div className="col-span-2 flex items-center justify-end gap-2.5 text-right">
                        <div className="min-w-0">
                          <span className="font-black text-sm text-slate-900 block truncate">
                            {match.awayTeam.name}
                          </span>
                          <span className="text-[10px] text-slate-400">Visitante</span>
                        </div>
                        <TeamBadge badge={match.awayTeam.badge} name={match.awayTeam.name} size="md" />
                      </div>
                    </div>

                    {/* Betting Markets: 1X2 Buttons */}
                    <div className="pt-2 border-t border-slate-100">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                        Mercado Principal 1X2 (Resultado Final)
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {/* 1 - Local */}
                        <button
                          onClick={() =>
                            handleToggleSelection({
                              matchId: match.id,
                              matchTitle: `${match.homeTeam.shortName} vs ${match.awayTeam.shortName}`,
                              league: match.leagueName,
                              market: '1x2',
                              selection: '1',
                              selectionLabel: `Gana ${match.homeTeam.name}`,
                              odds: odds.home
                            })
                          }
                          className={`p-2.5 rounded-xl border text-center transition-all ${
                            isSelectedHome
                              ? 'bg-blue-600 text-white border-blue-600 font-black shadow-sm'
                              : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                          }`}
                        >
                          <span className="text-[10px] text-slate-500 block">1 (Local)</span>
                          <span className="font-mono font-black text-sm">{odds.home.toFixed(2)}</span>
                        </button>

                        {/* X - Empate */}
                        <button
                          onClick={() =>
                            handleToggleSelection({
                              matchId: match.id,
                              matchTitle: `${match.homeTeam.shortName} vs ${match.awayTeam.shortName}`,
                              league: match.leagueName,
                              market: '1x2',
                              selection: 'X',
                              selectionLabel: 'Empate',
                              odds: odds.draw
                            })
                          }
                          className={`p-2.5 rounded-xl border text-center transition-all ${
                            isSelectedDraw
                              ? 'bg-blue-600 text-white border-blue-600 font-black shadow-sm'
                              : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                          }`}
                        >
                          <span className="text-[10px] text-slate-500 block">X (Empate)</span>
                          <span className="font-mono font-black text-sm">{odds.draw.toFixed(2)}</span>
                        </button>

                        {/* 2 - Visitante */}
                        <button
                          onClick={() =>
                            handleToggleSelection({
                              matchId: match.id,
                              matchTitle: `${match.homeTeam.shortName} vs ${match.awayTeam.shortName}`,
                              league: match.leagueName,
                              market: '1x2',
                              selection: '2',
                              selectionLabel: `Gana ${match.awayTeam.name}`,
                              odds: odds.away
                            })
                          }
                          className={`p-2.5 rounded-xl border text-center transition-all ${
                            isSelectedAway
                              ? 'bg-blue-600 text-white border-blue-600 font-black shadow-sm'
                              : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                          }`}
                        >
                          <span className="text-[10px] text-slate-500 block">2 (Visitante)</span>
                          <span className="font-mono font-black text-sm">{odds.away.toFixed(2)}</span>
                        </button>
                      </div>

                      {/* Secondary Markets: Over / Under 2.5 goals */}
                      {odds.over25 && (
                        <div className="grid grid-cols-2 gap-2 mt-2">
                          <button
                            onClick={() =>
                              handleToggleSelection({
                                matchId: match.id,
                                matchTitle: `${match.homeTeam.shortName} vs ${match.awayTeam.shortName}`,
                                league: match.leagueName,
                                market: 'over_under',
                                selection: 'Over 2.5',
                                selectionLabel: '+2.5 Goles Totales',
                                odds: odds.over25!
                              })
                            }
                            className={`p-2 rounded-xl border text-xs flex items-center justify-between transition-all ${
                              isSelectedOver
                                ? 'bg-blue-600 text-white border-blue-600 font-bold'
                                : 'bg-slate-50/70 hover:bg-slate-100 text-slate-700 border-slate-200'
                            }`}
                          >
                            <span>+2.5 Goles</span>
                            <span className="font-mono font-bold">{odds.over25.toFixed(2)}</span>
                          </button>

                          <button
                            onClick={() =>
                              handleToggleSelection({
                                matchId: match.id,
                                matchTitle: `${match.homeTeam.shortName} vs ${match.awayTeam.shortName}`,
                                league: match.leagueName,
                                market: 'over_under',
                                selection: 'Under 2.5',
                                selectionLabel: '-2.5 Goles Totales',
                                odds: odds.under25!
                              })
                            }
                            className={`p-2 rounded-xl border text-xs flex items-center justify-between transition-all ${
                              isSelectedUnder
                                ? 'bg-blue-600 text-white border-blue-600 font-bold'
                                : 'bg-slate-50/70 hover:bg-slate-100 text-slate-700 border-slate-200'
                            }`}
                          >
                            <span>-2.5 Goles</span>
                            <span className="font-mono font-bold">{odds.under25!.toFixed(2)}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Col: Interactive Bet Slip (Boleto de Apuesta) */}
          <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-lg sticky top-20 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-sm">
                  {selections.length}
                </span>
                <div>
                  <h3 className="font-black text-slate-900 text-base">Boleto de Apuestas</h3>
                  <span className="text-[11px] text-slate-400">
                    {selections.length <= 1 ? 'Apuesta Simple' : `Parlay / Combinada (${selections.length} selecciones)`}
                  </span>
                </div>
              </div>

              {selections.length > 0 && (
                <button
                  onClick={clearSlip}
                  className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1 font-bold"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Limpiar</span>
                </button>
              )}
            </div>

            {/* Selections List */}
            {selections.length === 0 ? (
              <div className="text-center py-8 text-slate-400 space-y-2">
                <TrendingUp className="w-8 h-8 mx-auto opacity-40 text-blue-600" />
                <p className="text-xs font-medium">Selecciona cuotas de los partidos para armar tu boleto.</p>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                {selections.map((sel) => (
                  <div
                    key={sel.matchId}
                    className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <span className="font-bold text-slate-900 block truncate">{sel.matchTitle}</span>
                      <span className="text-[11px] text-blue-600 font-bold">{sel.selectionLabel}</span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono font-black text-slate-900 bg-white px-2 py-1 rounded-lg border border-slate-200">
                        {sel.odds.toFixed(2)}
                      </span>
                      <button
                        onClick={() => removeSelection(sel.matchId)}
                        className="text-slate-400 hover:text-red-500"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Error in Slip */}
            {betErrorMessage && (
              <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{betErrorMessage}</span>
              </div>
            )}

            {/* Stake Input & Summary */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              {/* Currency selector for bet */}
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-700">Moneda de Apuesta:</span>
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  <button
                    onClick={() => setStakeCurrency('CUP')}
                    className={`px-3 py-1 rounded-lg font-bold text-xs transition-colors ${
                      stakeCurrency === 'CUP' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    🇨🇺 CUP
                  </button>
                  <button
                    onClick={() => setStakeCurrency('USDT')}
                    className={`px-3 py-1 rounded-lg font-bold text-xs transition-colors ${
                      stakeCurrency === 'USDT' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    🟢 USDT
                  </button>
                </div>
              </div>

              {/* Stake Amount Input */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-slate-700">Importe a Apostar</span>
                  <span className="text-slate-400 font-mono text-[11px]">
                    Saldo: ${currentAvailableBalance} {stakeCurrency}
                  </span>
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-slate-400 font-bold text-sm">$</span>
                  <input
                    type="number"
                    min={minBetRequired}
                    value={stakeAmount}
                    onChange={(e) => setStakeAmount(e.target.value)}
                    className="w-full pl-7 pr-12 py-2.5 rounded-xl border border-slate-300 font-mono font-black text-base focus:outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="100"
                  />
                  <span className="absolute right-3 top-2.5 text-slate-400 font-bold text-xs">
                    {stakeCurrency}
                  </span>
                </div>

                {/* Quick stake buttons */}
                <div className="flex gap-1.5 mt-2">
                  {(stakeCurrency === 'CUP' ? [50, 100, 250, 500, 1000] : [1, 5, 10, 25, 50]).map((amt) => (
                    <button
                      key={amt}
                      onClick={() => setStakeAmount(amt.toString())}
                      className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-[10px] font-bold rounded-lg text-slate-700 transition-colors"
                    >
                      ${amt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Multiplier and Potential Payout */}
              <div className="p-3 rounded-2xl bg-slate-900 text-white space-y-1.5">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Cuota Total Acumulada:</span>
                  <span className="font-mono font-bold text-amber-400 text-sm">
                    {totalOdds.toFixed(2)}x
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200">Ganancia Potencial:</span>
                  <span className="font-mono font-black text-emerald-400 text-lg sm:text-xl">
                    ${potentialWin.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}{' '}
                    <span className="text-xs font-sans text-emerald-300">{stakeCurrency}</span>
                  </span>
                </div>
              </div>

              {/* Submit Bet Button */}
              {user ? (
                <button
                  onClick={handlePlaceBet}
                  disabled={isSubmittingBet || selections.length === 0}
                  className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-2xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Trophy className="w-4 h-4" />
                  <span>
                    {isSubmittingBet
                      ? 'Confirmando Boleto...'
                      : `Apostar $${numericStake} ${stakeCurrency}`}
                  </span>
                </button>
              ) : (
                <button
                  onClick={onOpenAuth}
                  className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Wallet className="w-4 h-4" />
                  <span>Inicia Sesión para Confirmar</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MIS BOLETOS DE APUESTA */}
      {activeTab === 'my_bets' && (
        <div className="space-y-4">
          {!user ? (
            <div className="p-8 bg-white rounded-3xl border border-slate-200 text-center space-y-3">
              <Trophy className="w-10 h-10 mx-auto text-blue-600 opacity-60" />
              <h3 className="font-bold text-slate-900 text-base">Inicia sesión para ver tus boletos</h3>
              <button
                onClick={onOpenAuth}
                className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold"
              >
                Iniciar Sesión
              </button>
            </div>
          ) : userBets.length === 0 ? (
            <div className="p-8 bg-white rounded-3xl border border-slate-200 text-center space-y-2">
              <Clock className="w-10 h-10 mx-auto text-slate-400 opacity-50" />
              <h3 className="font-bold text-slate-900 text-base">Aún no has realizado ninguna apuesta</h3>
              <p className="text-xs text-slate-500">Selecciona partidos en la cartelera para comenzar a jugar.</p>
              <button
                onClick={() => setActiveTab('fixtures')}
                className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold"
              >
                Ver Cartelera de Partidos
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {userBets.map((bet) => (
                <div
                  key={bet.id}
                  className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-slate-500">Ticket #{bet.id?.slice(0, 7)}</span>
                      <span className="text-slate-400">{bet.createdAt}</span>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-full font-bold text-[11px] uppercase ${
                        bet.status === 'won'
                          ? 'bg-emerald-100 text-emerald-800'
                          : bet.status === 'lost'
                          ? 'bg-red-100 text-red-800'
                          : bet.status === 'paid'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {bet.status === 'won' ? '¡Ganada!' : bet.status === 'lost' ? 'Perdida' : bet.status === 'paid' ? 'Cobrada' : 'Pendiente'}
                    </span>
                  </div>

                  {/* Selections in this ticket */}
                  <div className="space-y-1.5">
                    {bet.selections.map((sel, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-slate-50 text-xs flex items-center justify-between gap-2"
                      >
                        <div>
                          <span className="font-bold text-slate-900 block">{sel.matchTitle}</span>
                          <span className="text-[11px] text-blue-600">{sel.selectionLabel}</span>
                        </div>
                        <span className="font-mono font-bold text-slate-700">{sel.odds.toFixed(2)}x</span>
                      </div>
                    ))}
                  </div>

                  {/* Ticket financial summary */}
                  <div className="p-3 rounded-2xl bg-slate-900 text-white flex items-center justify-between text-xs">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Importe Apostado</span>
                      <span className="font-mono font-bold text-white text-sm">
                        ${bet.stake} {bet.currency}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Cuota Total</span>
                      <span className="font-mono font-bold text-amber-400 text-sm">{bet.totalOdds}x</span>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-400 block text-[10px]">Premio Potencial</span>
                      <span className="font-mono font-black text-emerald-400 text-base">
                        ${bet.potentialWin.toLocaleString()} {bet.currency}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
}
