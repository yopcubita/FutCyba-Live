import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { 
  Shield, 
  Users, 
  Settings, 
  ArrowDownLeft, 
  ArrowUpRight, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Save, 
  CreditCard, 
  Coins, 
  Trophy, 
  Activity, 
  RefreshCw, 
  Plus, 
  AlertCircle,
  Eye,
  Check,
  Lock
} from 'lucide-react';
import { 
  subscribeAdminSettings, 
  saveAdminSettings, 
  subscribeActiveUsers, 
  subscribeAllTransactions, 
  updateTransactionStatus, 
  subscribeAllBets, 
  settleBet,
  saveCustomMatch
} from '../services/firestoreService';
import { 
  AdminSettings, 
  OnlinePresenceUser, 
  Transaction, 
  BetSlip, 
  Match 
} from '../types';
import { DEFAULT_ADMIN_SETTINGS } from '../data/mockFootballData';

interface AdminConsoleProps {
  user: User | null;
  onOpenAuth: () => void;
  matches: Match[];
}

export function AdminConsole({ user, onOpenAuth, matches }: AdminConsoleProps) {
  // Tabs: 'presence' | 'deposits' | 'withdrawals' | 'bets' | 'odds' | 'config'
  const [activeTab, setActiveTab] = useState<'presence' | 'deposits' | 'withdrawals' | 'bets' | 'odds' | 'config'>('presence');

  const [adminSettings, setAdminSettings] = useState<AdminSettings>(DEFAULT_ADMIN_SETTINGS);
  const [onlineUsers, setOnlineUsers] = useState<OnlinePresenceUser[]>([]);
  const [allTransactions, setAllTransactions] = useState<Transaction[]>([]);
  const [allBets, setAllBets] = useState<BetSlip[]>([]);

  // Editable settings state
  const [formData, setFormData] = useState<AdminSettings>(DEFAULT_ADMIN_SETTINGS);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Filter for transactions
  const [txFilter, setTxFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');

  // Match live edit state
  const [selectedMatchForScore, setSelectedMatchForScore] = useState<Match | null>(null);
  const [homeScoreInput, setHomeScoreInput] = useState<number>(0);
  const [awayScoreInput, setAwayScoreInput] = useState<number>(0);
  const [matchMinuteInput, setMatchMinuteInput] = useState<number>(0);
  const [matchStatusInput, setMatchStatusInput] = useState<'upcoming' | 'live' | 'finished' | 'halftime'>('upcoming');

  // Subscriptions
  useEffect(() => {
    const unsubSettings = subscribeAdminSettings((s) => {
      setAdminSettings(s);
      setFormData(s);
    });
    const unsubUsers = subscribeActiveUsers((users) => setOnlineUsers(users));
    const unsubTx = subscribeAllTransactions((txs) => setAllTransactions(txs));
    const unsubBets = subscribeAllBets((bets) => setAllBets(bets));

    return () => {
      unsubSettings();
      unsubUsers();
      unsubTx();
      unsubBets();
    };
  }, []);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await saveAdminSettings(formData);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err: any) {
      alert('Error al guardar configuración: ' + err.message);
    }
  };

  // Approve / Reject transaction
  const handleProcessTransaction = async (txId: string, status: 'approved' | 'rejected') => {
    setActionLoading(txId);
    try {
      await updateTransactionStatus(txId, status);
      setStatusMessage(`Transacción ${status === 'approved' ? 'aprobada' : 'rechazada'} exitosamente.`);
      setTimeout(() => setStatusMessage(null), 3000);
    } catch (err: any) {
      alert('Error procesando transacción: ' + err.message);
    } finally {
      setActionLoading(null);
    }
  };

  // Settle single Bet
  const handleSettleBet = async (betId: string, result: 'won' | 'lost' | 'cancelled') => {
    setActionLoading(betId);
    try {
      await settleBet(betId, result);
      setStatusMessage(`Boleto de apuesta actualizado a: ${result.toUpperCase()}`);
      setTimeout(() => setStatusMessage(null), 3000);
    } catch (err: any) {
      alert('Error al liquidar apuesta: ' + err.message);
    } finally {
      setActionLoading(null);
    }
  };

  // Save live match score update
  const handleUpdateMatchScore = async () => {
    if (!selectedMatchForScore) return;
    try {
      const updatedMatch: Match = {
        ...selectedMatchForScore,
        homeTeam: { ...selectedMatchForScore.homeTeam, score: homeScoreInput },
        awayTeam: { ...selectedMatchForScore.awayTeam, score: awayScoreInput },
        currentMinute: matchMinuteInput,
        status: matchStatusInput
      };
      await saveCustomMatch(updatedMatch);
      alert('Marcador y estado de partido actualizados.');
      setSelectedMatchForScore(null);
    } catch (e: any) {
      alert('Error guardando partido: ' + e.message);
    }
  };

  const pendingDeposits = allTransactions.filter((t) => t.type === 'deposit' && t.status === 'pending');
  const pendingWithdrawals = allTransactions.filter((t) => t.type === 'withdrawal' && t.status === 'pending');
  const activeUsersCount = onlineUsers.filter((u) => u.isOnline).length || 1;

  return (
    <div className="space-y-6">
      
      {/* Admin Header Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-blue-950 rounded-3xl p-6 text-white shadow-xl border border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-black shadow-lg">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[11px] font-bold uppercase tracking-wider">
                  Panel Maestro
                </span>
                <span className="text-xs text-slate-400 font-mono">Consola de Administración FutCuba</span>
              </div>
              <h1 className="text-2xl font-black text-white mt-1">Gestor de Apuestas & Pagos</h1>
            </div>
          </div>

          {/* Connected Users Live Indicator */}
          <div className="bg-slate-800/80 p-3.5 rounded-2xl border border-slate-700 flex items-center gap-3 shrink-0">
            <span className="relative flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
            </span>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Usuarios Conectados</span>
              <span className="text-lg font-black font-mono text-emerald-400">
                {activeUsersCount} <span className="text-xs font-normal text-slate-300">en vivo</span>
              </span>
            </div>
          </div>
        </div>

        {/* Global Quick Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-800">
          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Recargas Pendientes</span>
            <span className="text-xl font-black font-mono text-amber-400">{pendingDeposits.length}</span>
          </div>

          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Retiros Pendientes</span>
            <span className="text-xl font-black font-mono text-blue-400">{pendingWithdrawals.length}</span>
          </div>

          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Boletos Emitidos</span>
            <span className="text-xl font-black font-mono text-emerald-400">{allBets.length}</span>
          </div>

          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Estado de Apuestas</span>
            <span className="text-sm font-bold text-emerald-400 flex items-center gap-1 mt-1">
              <CheckCircle2 className="w-4 h-4" /> Activas
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200 scrollbar-none">
        <button
          onClick={() => setActiveTab('presence')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap flex items-center gap-1.5 transition-all ${
            activeTab === 'presence'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Monitor de Usuarios ({activeUsersCount})</span>
        </button>

        <button
          onClick={() => setActiveTab('deposits')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap flex items-center gap-1.5 transition-all ${
            activeTab === 'deposits'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <ArrowDownLeft className="w-4 h-4 text-emerald-600" />
          <span>Recargas Transfermóvil & USDT ({pendingDeposits.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('withdrawals')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap flex items-center gap-1.5 transition-all ${
            activeTab === 'withdrawals'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <ArrowUpRight className="w-4 h-4 text-blue-600" />
          <span>Retiros ({pendingWithdrawals.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('bets')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap flex items-center gap-1.5 transition-all ${
            activeTab === 'bets'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Trophy className="w-4 h-4 text-amber-500" />
          <span>Boletos & Liquidación ({allBets.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('odds')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap flex items-center gap-1.5 transition-all ${
            activeTab === 'odds'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Activity className="w-4 h-4 text-purple-600" />
          <span>Partidos en Vivo & Cuotas</span>
        </button>

        <button
          onClick={() => setActiveTab('config')}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap flex items-center gap-1.5 transition-all ${
            activeTab === 'config'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>Configurar Tarjetas y Límites</span>
        </button>
      </div>

      {/* Global Status banner */}
      {statusMessage && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* ===================== TAB 1: PRESENCIA DE USUARIOS ===================== */}
      {activeTab === 'presence' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900">Usuarios Conectados en Tiempo Real</h2>
              <p className="text-xs text-slate-500">Monitor de hinchas y apostadores activos en la plataforma</p>
            </div>
            <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full font-bold text-xs">
              {activeUsersCount} activos ahora
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {onlineUsers.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-xs">
                No hay usuarios registrados actualmente.
              </div>
            ) : (
              onlineUsers.map((u, i) => (
                <div key={i} className="py-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                    <div>
                      <span className="font-bold text-slate-900 block">{u.userName}</span>
                      <span className="text-[11px] text-slate-400">Viendo sección: <strong className="text-blue-600">{u.currentView}</strong></span>
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">{u.lastSeen}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ===================== TAB 2: RECARGAS (DEPOSITOS) ===================== */}
      {activeTab === 'deposits' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-black text-slate-900">Solicitudes de Recarga (Depósitos)</h2>
              <p className="text-xs text-slate-500">Verifica los SMS de Transfermóvil o la red USDT y aprueba para acreditar saldo</p>
            </div>

            {/* Filter */}
            <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-bold">
              {(['pending', 'approved', 'rejected', 'all'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setTxFilter(f)}
                  className={`px-3 py-1 rounded-lg capitalize transition-colors ${
                    txFilter === f ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600'
                  }`}
                >
                  {f === 'pending' ? 'Pendientes' : f === 'approved' ? 'Aprobadas' : f === 'rejected' ? 'Rechazadas' : 'Todas'}
                </button>
              ))}
            </div>
          </div>

          {/* Transactions List */}
          <div className="space-y-3">
            {allTransactions
              .filter((t) => t.type === 'deposit' && (txFilter === 'all' || t.status === txFilter))
              .map((tx) => (
                <div
                  key={tx.id}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-black text-slate-900 text-sm">
                        +${tx.amount.toLocaleString()} {tx.currency}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        tx.paymentMethod === 'transfermovil' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {tx.paymentMethod === 'transfermovil' ? '🇨🇺 Transfermóvil' : '🟢 USDT'}
                      </span>
                      <span className="text-slate-400 font-mono text-[10px]">{tx.createdAt}</span>
                    </div>

                    <div className="text-slate-600 space-y-0.5">
                      <p>
                        <strong>Usuario:</strong> {tx.userName} ({tx.userEmail})
                      </p>
                      {tx.referenceId && (
                        <p className="font-mono text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md inline-block">
                          <strong>ID SMS Transfermóvil:</strong> {tx.referenceId}
                        </p>
                      )}
                      {tx.senderPhone && <p><strong>Teléfono Remitente:</strong> {tx.senderPhone}</p>}
                      {tx.txHash && (
                        <p className="font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md break-all">
                          <strong>TXID Hash:</strong> {tx.txHash}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    {tx.status === 'pending' ? (
                      <>
                        <button
                          onClick={() => handleProcessTransaction(tx.id, 'approved')}
                          disabled={actionLoading === tx.id}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold rounded-xl shadow-sm flex items-center gap-1.5 transition-colors"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Aprobar & Acreditar</span>
                        </button>
                        <button
                          onClick={() => handleProcessTransaction(tx.id, 'rejected')}
                          disabled={actionLoading === tx.id}
                          className="px-3 py-2 bg-red-100 hover:bg-red-200 text-red-700 font-bold rounded-xl transition-colors"
                        >
                          Rechazar
                        </button>
                      </>
                    ) : (
                      <span className={`px-3 py-1 rounded-full font-bold text-xs ${
                        tx.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {tx.status === 'approved' ? 'Aprobado y Acreditado' : 'Rechazado'}
                      </span>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* ===================== TAB 3: RETIROS ===================== */}
      {activeTab === 'withdrawals' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
          <div>
            <h2 className="text-lg font-black text-slate-900">Solicitudes de Retiro de Ganancias</h2>
            <p className="text-xs text-slate-500">Transfiere por Transfermóvil a la tarjeta del usuario o envía USDT</p>
          </div>

          <div className="space-y-3">
            {allTransactions.filter((t) => t.type === 'withdrawal').length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-xs">
                No hay solicitudes de retiro registradas.
              </div>
            ) : (
              allTransactions
                .filter((t) => t.type === 'withdrawal')
                .map((tx) => (
                  <div
                    key={tx.id}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-black text-slate-900 text-sm">
                          -${tx.amount.toLocaleString()} {tx.currency}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800">
                          {tx.paymentMethod === 'transfermovil' ? '🇨🇺 Transfermóvil' : '🟢 USDT'}
                        </span>
                        <span className="text-slate-400 font-mono text-[10px]">{tx.createdAt}</span>
                      </div>

                      <div className="text-slate-600 space-y-0.5">
                        <p><strong>Usuario:</strong> {tx.userName} ({tx.userEmail})</p>
                        {tx.senderCard && (
                          <p className="font-mono text-blue-900 bg-blue-100 p-1.5 rounded-md inline-block font-bold">
                            Tarjeta Destino CUP: {tx.senderCard}
                          </p>
                        )}
                        {tx.cryptoAddress && (
                          <p className="font-mono text-emerald-900 bg-emerald-100 p-1.5 rounded-md break-all font-bold">
                            Wallet Destino USDT: {tx.cryptoAddress}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {tx.status === 'pending' ? (
                        <>
                          <button
                            onClick={() => handleProcessTransaction(tx.id, 'approved')}
                            disabled={actionLoading === tx.id}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold rounded-xl shadow-sm flex items-center gap-1.5 transition-colors"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Marcar Transferido</span>
                          </button>
                          <button
                            onClick={() => handleProcessTransaction(tx.id, 'rejected')}
                            disabled={actionLoading === tx.id}
                            className="px-3 py-2 bg-red-100 hover:bg-red-200 text-red-700 font-bold rounded-xl transition-colors"
                          >
                            Rechazar & Reembolsar
                          </button>
                        </>
                      ) : (
                        <span className={`px-3 py-1 rounded-full font-bold text-xs ${
                          tx.status === 'approved' ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {tx.status === 'approved' ? 'Transferido' : 'Rechazado'}
                        </span>
                      )}
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>
      )}

      {/* ===================== TAB 4: BOLETOS & LIQUIDACIÓN ===================== */}
      {activeTab === 'bets' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
          <div>
            <h2 className="text-lg font-black text-slate-900">Control de Boletos de Apuesta</h2>
            <p className="text-xs text-slate-500">Liquida boletos manualmente o verifica las ganancias</p>
          </div>

          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
            {allBets.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-xs">
                No hay boletos de apuesta emitidos aún.
              </div>
            ) : (
              allBets.map((bet) => (
                <div
                  key={bet.id}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 font-mono">Ticket #{bet.id?.slice(0, 8)}</span>
                      <span className="text-slate-500 font-medium">{bet.userName} ({bet.userEmail})</span>
                      <span className="text-slate-400 text-[10px] font-mono">{bet.createdAt}</span>
                    </div>

                    <div className="space-y-1">
                      {bet.selections.map((s, idx) => (
                        <div key={idx} className="text-[11px] text-slate-700 bg-white p-1.5 rounded-lg border border-slate-200 flex items-center justify-between">
                          <span>{s.matchTitle} - <strong className="text-blue-600">{s.selectionLabel}</strong></span>
                          <span className="font-mono font-bold text-slate-900">{s.odds}x</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 text-slate-600 pt-1">
                      <span>Apostado: <strong className="text-slate-900">${bet.stake} {bet.currency}</strong></span>
                      <span>Cuota: <strong className="text-amber-600">{bet.totalOdds}x</strong></span>
                      <span>Premio Potencial: <strong className="text-emerald-600">${bet.potentialWin} {bet.currency}</strong></span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    {bet.status === 'pending' ? (
                      <>
                        <button
                          onClick={() => handleSettleBet(bet.id, 'won')}
                          disabled={actionLoading === bet.id}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-sm"
                        >
                          Pagar Ganador
                        </button>
                        <button
                          onClick={() => handleSettleBet(bet.id, 'lost')}
                          disabled={actionLoading === bet.id}
                          className="px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-700 font-bold rounded-xl"
                        >
                          Marcar Perdido
                        </button>
                      </>
                    ) : (
                      <span className={`px-3 py-1 rounded-full font-bold text-xs uppercase ${
                        bet.status === 'won' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {bet.status}
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ===================== TAB 5: PARTIDOS EN VIVO & CUOTAS ===================== */}
      {activeTab === 'odds' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
          <div>
            <h2 className="text-lg font-black text-slate-900">Gestor de Partidos en Vivo y Marcadores</h2>
            <p className="text-xs text-slate-500">Actualiza goles en directo, minutos de juego y resultados finales</p>
          </div>

          {selectedMatchForScore && (
            <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 space-y-3">
              <h3 className="font-bold text-blue-900 text-sm">
                Editando: {selectedMatchForScore.homeTeam.name} vs {selectedMatchForScore.awayTeam.name}
              </h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="font-bold block mb-1">Goles {selectedMatchForScore.homeTeam.shortName}</label>
                  <input
                    type="number"
                    value={homeScoreInput}
                    onChange={(e) => setHomeScoreInput(parseInt(e.target.value) || 0)}
                    className="w-full p-2 rounded-xl border border-slate-300 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">Goles {selectedMatchForScore.awayTeam.shortName}</label>
                  <input
                    type="number"
                    value={awayScoreInput}
                    onChange={(e) => setAwayScoreInput(parseInt(e.target.value) || 0)}
                    className="w-full p-2 rounded-xl border border-slate-300 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">Minuto Actual</label>
                  <input
                    type="number"
                    value={matchMinuteInput}
                    onChange={(e) => setMatchMinuteInput(parseInt(e.target.value) || 0)}
                    className="w-full p-2 rounded-xl border border-slate-300 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">Estado</label>
                  <select
                    value={matchStatusInput}
                    onChange={(e) => setMatchStatusInput(e.target.value as any)}
                    className="w-full p-2 rounded-xl border border-slate-300 font-bold"
                  >
                    <option value="upcoming">Programado / Próximo</option>
                    <option value="live">En Vivo</option>
                    <option value="halftime">Medio Tiempo</option>
                    <option value="finished">Finalizado</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-2 justify-end">
                <button
                  onClick={() => setSelectedMatchForScore(null)}
                  className="px-3 py-1.5 rounded-xl bg-slate-200 text-slate-700 font-bold text-xs"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleUpdateMatchScore}
                  className="px-4 py-1.5 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-sm"
                >
                  Guardar Cambios en Vivo
                </button>
              </div>
            </div>
          )}

          <div className="space-y-2">
            {matches.map((m) => (
              <div
                key={m.id}
                className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs flex items-center justify-between"
              >
                <div>
                  <span className="font-bold text-slate-900">
                    {m.homeTeam.name} ({m.homeTeam.score}) vs {m.awayTeam.name} ({m.awayTeam.score})
                  </span>
                  <span className="text-slate-400 block text-[11px]">
                    {m.leagueName} • {m.status === 'live' ? `EN VIVO ${m.currentMinute}'` : m.status === 'finished' ? 'Finalizado' : 'Programado'}
                  </span>
                </div>

                <button
                  onClick={() => {
                    setSelectedMatchForScore(m);
                    setHomeScoreInput(m.homeTeam.score);
                    setAwayScoreInput(m.awayTeam.score);
                    setMatchMinuteInput(m.currentMinute || 0);
                    setMatchStatusInput(m.status);
                  }}
                  className="px-3 py-1.5 bg-slate-900 text-white rounded-xl font-bold hover:bg-blue-600 transition-colors"
                >
                  Actualizar Marcador
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===================== TAB 6: CONFIGURACIÓN GENERAL ===================== */}
      {activeTab === 'config' && (
        <form onSubmit={handleSaveSettings} className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-7 shadow-sm space-y-6">
          <div>
            <h2 className="text-lg font-black text-slate-900">Configuración de Cuentas de Cobro & Límites</h2>
            <p className="text-xs text-slate-500">
              Ingresa los datos de tu tarjeta Transfermóvil y billetera USDT a donde los usuarios enviarán sus recargas
            </p>
          </div>

          {/* Section 1: Transfermóvil */}
          <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 space-y-4">
            <h3 className="font-black text-blue-950 text-sm flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-blue-600" />
              <span>Datos de Cobro por Transfermóvil (CUP)</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Tu Tarjeta Magnética Receptora (16 dígitos) *
                </label>
                <input
                  type="text"
                  value={formData.transfermovilCard}
                  onChange={(e) => setFormData({ ...formData, transfermovilCard: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-mono font-bold text-sm bg-white"
                  placeholder="9225 1234 5678 9012"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Nombre Completo del Titular *
                </label>
                <input
                  type="text"
                  value={formData.transfermovilName}
                  onChange={(e) => setFormData({ ...formData, transfermovilName: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-bold bg-white"
                  placeholder="Ej: Administrador FutCuba"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Banco Emisor
                </label>
                <input
                  type="text"
                  value={formData.transfermovilBank}
                  onChange={(e) => setFormData({ ...formData, transfermovilBank: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 bg-white"
                  placeholder="Banco Metropolitano / BANDEC / BPA"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Teléfono de Notificación SMS
                </label>
                <input
                  type="text"
                  value={formData.transfermovilPhone}
                  onChange={(e) => setFormData({ ...formData, transfermovilPhone: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-mono bg-white"
                  placeholder="+53 52123456"
                />
              </div>
            </div>
          </div>

          {/* Section 2: USDT */}
          <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-4">
            <h3 className="font-black text-emerald-950 text-sm flex items-center gap-1.5">
              <Coins className="w-4 h-4 text-emerald-600" />
              <span>Datos de Cobro en USDT (Cripto)</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="sm:col-span-2">
                <label className="font-bold text-slate-700 block mb-1">
                  Dirección de Billetera USDT (TRC20) *
                </label>
                <input
                  type="text"
                  value={formData.usdtAddress}
                  onChange={(e) => setFormData({ ...formData, usdtAddress: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-mono font-bold text-xs bg-white"
                  placeholder="TPk..."
                  required
                />
              </div>
            </div>
          </div>

          {/* Section 3: Betting Limits */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <h3 className="font-black text-slate-900 text-sm flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>Límites de Apuesta & Depósito</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Apuesta Mínima CUP</label>
                <input
                  type="number"
                  value={formData.minBetCup}
                  onChange={(e) => setFormData({ ...formData, minBetCup: parseFloat(e.target.value) || 0 })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-mono font-bold bg-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Apuesta Mínima USDT</label>
                <input
                  type="number"
                  value={formData.minBetUsdt}
                  onChange={(e) => setFormData({ ...formData, minBetUsdt: parseFloat(e.target.value) || 0 })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-mono font-bold bg-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Depósito Mínimo CUP</label>
                <input
                  type="number"
                  value={formData.minDepositCup}
                  onChange={(e) => setFormData({ ...formData, minDepositCup: parseFloat(e.target.value) || 0 })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-mono font-bold bg-white"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Depósito Mínimo USDT</label>
                <input
                  type="number"
                  value={formData.minDepositUsdt}
                  onChange={(e) => setFormData({ ...formData, minDepositUsdt: parseFloat(e.target.value) || 0 })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-mono font-bold bg-white"
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex items-center justify-between pt-2">
            {saveSuccess && (
              <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> ¡Configuración guardada exitosamente!
              </span>
            )}
            <button
              type="submit"
              className="ml-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-sm shadow-md transition-all flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Guardar Configuración de Pagos</span>
            </button>
          </div>
        </form>
      )}

    </div>
  );
}
