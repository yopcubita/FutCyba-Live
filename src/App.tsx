/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  onAuthStateChanged, 
  signOut, 
  User 
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType, testConnection } from './firebase';
import { INITIAL_MATCHES } from './data/mockFootballData';
import { Match, LeagueType, UserWallet, OnlinePresenceUser } from './types';
import { audioNarrator } from './services/audioNarration';
import { 
  updateUserDataSaver, 
  subscribeUserWallet, 
  sendPresenceHeartbeat, 
  subscribeActiveUsers,
  subscribeCustomMatches
} from './services/firestoreService';

import { Header } from './components/Header';
import { MatchCard } from './components/MatchCard';
import { MatchDetailModal } from './components/MatchDetailModal';
import { AudioRadioBar } from './components/AudioRadioBar';
import { CubanFootballHub } from './components/CubanFootballHub';
import { NationalTeamHub } from './components/NationalTeamHub';
import { NewsFeed } from './components/NewsFeed';
import { StandingsTable } from './components/StandingsTable';
import { UserProfileModal } from './components/UserProfileModal';
import { BettingHub } from './components/BettingHub';
import { AdminConsole } from './components/AdminConsole';
import { WalletModal } from './components/WalletModal';

import { Shield, Flame, WifiOff, Trophy, Sparkles, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // App Navigation & View State
  const [activeTab, setActiveTab] = useState<string>('matches');
  const [selectedLeagueFilter, setSelectedLeagueFilter] = useState<LeagueType>('all');
  const [dataSaverMode, setDataSaverMode] = useState<boolean>(false);

  // Matches State with Custom Live Admin Updates
  const [customMatches, setCustomMatches] = useState<Match[]>([]);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);

  // Wallet & Presence State
  const [wallet, setWallet] = useState<UserWallet>({ cup: 0, usdt: 0 });
  const [onlineUsers, setOnlineUsers] = useState<OnlinePresenceUser[]>([]);

  // Audio Radio State
  const [isRadioPlaying, setIsRadioPlaying] = useState<boolean>(false);

  // Modals
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState<boolean>(false);

  // Merge initial matches with real-time custom admin matches
  const matches = useMemo(() => {
    const map = new Map<string, Match>();
    INITIAL_MATCHES.forEach((m) => map.set(m.id, m));
    customMatches.forEach((m) => map.set(m.id, m));
    return Array.from(map.values());
  }, [customMatches]);

  // Init Firebase Auth listener
  useEffect(() => {
    testConnection();

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setError(null);

        try {
          const userDocPath = `users/${currentUser.uid}`;
          const userRef = doc(db, 'users', currentUser.uid);
          
          let userSnap = null;
          try {
            userSnap = await getDoc(userRef);
          } catch (fetchErr: unknown) {
            const msg = fetchErr instanceof Error ? fetchErr.message : String(fetchErr);
            if (!msg.includes('offline')) {
              handleFirestoreError(fetchErr, OperationType.GET, userDocPath);
            }
          }

          if (!userSnap || !userSnap.exists()) {
            const initialData = {
              uid: currentUser.uid,
              email: currentUser.email || '',
              displayName: currentUser.displayName || '',
              photoURL: currentUser.photoURL || '',
              favoriteTeams: ['stgo', 'lhab'],
              dataSaverMode: false,
              wallet: { cup: 500, usdt: 10 }, // Welcome bonus for testing
              createdAt: serverTimestamp(),
            };

            try {
              await setDoc(userRef, initialData, { merge: true });
            } catch (createErr: unknown) {
              const msg = createErr instanceof Error ? createErr.message : String(createErr);
              if (!msg.includes('offline')) {
                handleFirestoreError(createErr, OperationType.CREATE, userDocPath);
              }
            }
          } else {
            const data = userSnap.data();
            if (data?.dataSaverMode !== undefined) {
              setDataSaverMode(data.dataSaverMode);
            }
          }
        } catch (err) {
          console.warn("User profile sync info:", err);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Real-time custom matches & online users subscriptions
  useEffect(() => {
    const unsubMatches = subscribeCustomMatches((list) => setCustomMatches(list));
    const unsubPresence = subscribeActiveUsers((list) => setOnlineUsers(list));

    return () => {
      unsubMatches();
      unsubPresence();
    };
  }, []);

  // Subscribe to user's wallet
  useEffect(() => {
    if (!user) {
      setWallet({ cup: 0, usdt: 0 });
      return;
    }
    const unsubWallet = subscribeUserWallet(user.uid, (w) => setWallet(w));
    return () => unsubWallet();
  }, [user]);

  // Presence heartbeat every 45s
  useEffect(() => {
    const currentUserName = user?.displayName || user?.email?.split('@')[0] || 'Aficionado Anónimo';
    const currentUserId = user?.uid || 'guest_' + Math.random().toString(36).substring(7);

    sendPresenceHeartbeat(currentUserId, currentUserName, activeTab);
    const interval = setInterval(() => {
      sendPresenceHeartbeat(currentUserId, currentUserName, activeTab);
    }, 45000);

    return () => clearInterval(interval);
  }, [user, activeTab]);

  const handleLogin = async () => {
    setError(null);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (err) {
      console.error("Login failed:", err);
      setError("No se pudo completar el inicio de sesión. Intente nuevamente.");
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setIsProfileModalOpen(false);
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const handleToggleDataSaver = async () => {
    const nextVal = !dataSaverMode;
    setDataSaverMode(nextVal);
    if (user) {
      try {
        await updateUserDataSaver(user.uid, nextVal);
      } catch (e) {
        console.error('Error saving dataSaver preference:', e);
      }
    }
  };

  // Toggle Radio
  const handleToggleRadio = () => {
    if (isRadioPlaying) {
      audioNarrator.stop();
      setIsRadioPlaying(false);
    } else {
      setIsRadioPlaying(true);
      audioNarrator.playWhistleSound();
      const live = matches.filter((m) => m.status === 'live');
      let intro = "Sintonizando Radio FutCuba Live. La voz del fútbol cubano y las apuestas deportivas. ";
      if (live.length > 0) {
        intro += `Tenemos ${live.length} partidos en disputa en este momento. `;
        live.forEach((m) => {
          intro += `${m.homeTeam.name} ${m.homeTeam.score}, ${m.awayTeam.name} ${m.awayTeam.score}, minuto ${m.currentMinute}. `;
        });
      } else {
        intro += "Conectados con la mejor información de la Liga Cubana, las ligas europeas y cuotas en tiempo real.";
      }
      audioNarrator.speak(intro);
    }
  };

  // Filtered matches
  const filteredMatches = selectedLeagueFilter === 'all'
    ? matches
    : matches.filter((m) => m.leagueId === selectedLeagueFilter);

  const activeOnlineCount = onlineUsers.length || 1;

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 pb-28">
      {/* Top Header */}
      <Header
        user={user}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        dataSaverMode={dataSaverMode}
        setDataSaverMode={handleToggleDataSaver}
        onOpenAuth={handleLogin}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenWallet={() => {
          if (!user) {
            handleLogin();
          } else {
            setIsWalletModalOpen(true);
          }
        }}
        wallet={wallet}
        liveMatches={matches}
        onSelectMatch={(m) => setSelectedMatch(m)}
        isRadioPlaying={isRadioPlaying}
        onToggleRadio={handleToggleRadio}
        onlineCount={activeOnlineCount}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: MATCHES & SCORES */}
          {activeTab === 'matches' && (
            <motion.div
              key="matches"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* League Filters */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                <button
                  onClick={() => setSelectedLeagueFilter('all')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                    selectedLeagueFilter === 'all'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  Todos los Partidos ({matches.length})
                </button>

                <button
                  onClick={() => setSelectedLeagueFilter('cuba_nacional')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                    selectedLeagueFilter === 'cuba_nacional'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  <span>🇨🇺</span>
                  <span>Campeonato Nacional</span>
                </button>

                <button
                  onClick={() => setSelectedLeagueFilter('cuba_seleccion')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                    selectedLeagueFilter === 'cuba_seleccion'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  <Shield className="w-3.5 h-3.5 text-amber-500" />
                  <span>Selección Cuba</span>
                </button>

                <button
                  onClick={() => setSelectedLeagueFilter('laliga')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                    selectedLeagueFilter === 'laliga'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  <span>🇪🇸</span>
                  <span>LaLiga</span>
                </button>

                <button
                  onClick={() => setSelectedLeagueFilter('premier')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                    selectedLeagueFilter === 'premier'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  <span>🏴󠁧󠁢󠁥󠁮󠁧󠁿</span>
                  <span>Premier League</span>
                </button>

                <button
                  onClick={() => setSelectedLeagueFilter('serie_a')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                    selectedLeagueFilter === 'serie_a'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  <span>🇮🇹</span>
                  <span>Serie A</span>
                </button>

                <button
                  onClick={() => setSelectedLeagueFilter('ligue_1')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                    selectedLeagueFilter === 'ligue_1'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  <span>🇫🇷</span>
                  <span>Ligue 1</span>
                </button>

                <button
                  onClick={() => setSelectedLeagueFilter('bundesliga')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                    selectedLeagueFilter === 'bundesliga'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  <span>🇩🇪</span>
                  <span>Bundesliga</span>
                </button>

                <button
                  onClick={() => setSelectedLeagueFilter('mls')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                    selectedLeagueFilter === 'mls'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  <span>🇺🇸</span>
                  <span>MLS</span>
                </button>

                <button
                  onClick={() => setSelectedLeagueFilter('champions')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                    selectedLeagueFilter === 'champions'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  <span>⭐</span>
                  <span>Champions</span>
                </button>
              </div>

              {/* Quick Betting CTA */}
              <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-3xl p-4 sm:p-5 text-slate-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-slate-950 text-amber-400 flex items-center justify-center font-black">
                    <Flame className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <h3 className="font-black text-base">¡Pronósticos y Apuestas Deportivas en CUP!</h3>
                    <p className="text-xs text-slate-900 font-medium">
                      Juega con cuotas en vivo en el fútbol cubano y las mejores ligas del mundo. Recargas por Transfermóvil.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab('betting')}
                  className="px-5 py-2.5 bg-slate-950 text-white rounded-xl text-xs font-black hover:bg-slate-900 transition-colors shrink-0 shadow-md"
                >
                  Ir a Casa de Apuestas
                </button>
              </div>

              {/* Data Saver Alert Banner (when active) */}
              {dataSaverMode && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <WifiOff className="w-4 h-4 text-emerald-600" />
                    <span><strong>Modo Ahorro de Datos Activo:</strong> Optimizado para Nauta y conexiones móviles en Cuba (consumo mínimo de megabytes).</span>
                  </div>
                  <button
                    onClick={handleToggleDataSaver}
                    className="font-bold underline hover:text-emerald-950"
                  >
                    Desactivar
                  </button>
                </div>
              )}

              {/* Matches List Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                {filteredMatches.map((match) => (
                  <MatchCard
                    key={match.id}
                    match={match}
                    onSelect={(m) => setSelectedMatch(m)}
                    onOpenComments={(m) => setSelectedMatch(m)}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 2: CASA DE APUESTAS (BETTING HUB) */}
          {activeTab === 'betting' && (
            <motion.div
              key="betting"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <BettingHub
                matches={matches}
                user={user}
                onOpenAuth={handleLogin}
                onOpenWallet={() => setIsWalletModalOpen(true)}
                onSelectMatch={(m) => setSelectedMatch(m)}
              />
            </motion.div>
          )}

          {/* TAB 3: CUBAN FOOTBALL HUB */}
          {activeTab === 'cuba' && (
            <motion.div
              key="cuba"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <CubanFootballHub />
            </motion.div>
          )}

          {/* TAB 4: NATIONAL TEAM HUB */}
          {activeTab === 'seleccion' && (
            <motion.div
              key="seleccion"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <NationalTeamHub />
            </motion.div>
          )}

          {/* TAB 5: STANDINGS */}
          {activeTab === 'standings' && (
            <motion.div
              key="standings"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <StandingsTable />
            </motion.div>
          )}

          {/* TAB 6: NEWS */}
          {activeTab === 'news' && (
            <motion.div
              key="news"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <NewsFeed />
            </motion.div>
          )}

          {/* TAB 7: ADMIN CONSOLE */}
          {activeTab === 'admin' && (
            <motion.div
              key="admin"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <AdminConsole
                user={user}
                onOpenAuth={handleLogin}
                matches={matches}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Persistent Floating Radio Narrator Bar */}
      <AudioRadioBar
        isPlaying={isRadioPlaying}
        onToggle={handleToggleRadio}
        matches={matches}
        onSelectMatch={(m) => setSelectedMatch(m)}
      />

      {/* Match Detail Modal */}
      {selectedMatch && (
        <MatchDetailModal
          match={selectedMatch}
          user={user}
          onClose={() => setSelectedMatch(null)}
          onOpenAuth={handleLogin}
        />
      )}

      {/* User Profile Modal */}
      {isProfileModalOpen && user && (
        <UserProfileModal
          user={user}
          onClose={() => setIsProfileModalOpen(false)}
          onLogout={handleLogout}
          dataSaverMode={dataSaverMode}
          onToggleDataSaver={handleToggleDataSaver}
        />
      )}

      {/* Wallet Modal (Recharge & Withdraw Transfermóvil / USDT) */}
      {isWalletModalOpen && user && (
        <WalletModal
          user={user}
          onClose={() => setIsWalletModalOpen(false)}
        />
      )}
    </div>
  );
}
