import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { 
  X, 
  Wallet, 
  ArrowDownLeft, 
  ArrowUpRight, 
  Copy, 
  Check, 
  CreditCard, 
  QrCode, 
  Smartphone, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  HelpCircle,
  Coins
} from 'lucide-react';
import { 
  subscribeUserWallet, 
  subscribeUserTransactions, 
  submitDepositRequest, 
  submitWithdrawalRequest,
  subscribeAdminSettings
} from '../services/firestoreService';
import { UserWallet, Transaction, AdminSettings } from '../types';
import { DEFAULT_ADMIN_SETTINGS } from '../data/mockFootballData';

interface WalletModalProps {
  user: User;
  onClose: () => void;
  initialTab?: 'deposit' | 'withdraw' | 'history';
}

export function WalletModal({ user, onClose, initialTab = 'deposit' }: WalletModalProps) {
  const [activeTab, setActiveTab] = useState<'deposit' | 'withdraw' | 'history'>(initialTab);
  const [wallet, setWallet] = useState<UserWallet>({ cup: 0, usdt: 0 });
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [adminSettings, setAdminSettings] = useState<AdminSettings>(DEFAULT_ADMIN_SETTINGS);

  // Form states - Deposit
  const [depositCurrency, setDepositCurrency] = useState<'CUP' | 'USDT'>('CUP');
  const [depositAmount, setDepositAmount] = useState<string>('500');
  const [referenceId, setReferenceId] = useState<string>('');
  const [senderPhone, setSenderPhone] = useState<string>('');
  const [senderCard, setSenderCard] = useState<string>('');
  const [txHash, setTxHash] = useState<string>('');
  const [isSubmittingDeposit, setIsSubmittingDeposit] = useState<boolean>(false);
  const [depositSuccess, setDepositSuccess] = useState<boolean>(false);

  // Form states - Withdraw
  const [withdrawCurrency, setWithdrawCurrency] = useState<'CUP' | 'USDT'>('CUP');
  const [withdrawAmount, setWithdrawAmount] = useState<string>('200');
  const [destCard, setDestCard] = useState<string>('');
  const [destCryptoAddress, setDestCryptoAddress] = useState<string>('');
  const [isSubmittingWithdraw, setIsSubmittingWithdraw] = useState<boolean>(false);
  const [withdrawSuccess, setWithdrawSuccess] = useState<boolean>(false);

  // UI helpers
  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const unsubWallet = subscribeUserWallet(user.uid, (w) => setWallet(w));
    const unsubTx = subscribeUserTransactions(user.uid, (txs) => setTransactions(txs));
    const unsubAdmin = subscribeAdminSettings((s) => setAdminSettings(s));

    return () => {
      unsubWallet();
      unsubTx();
      unsubAdmin();
    };
  }, [user.uid]);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  // Handle Deposit
  const handleDepositSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const amountNum = parseFloat(depositAmount);

    if (isNaN(amountNum) || amountNum <= 0) {
      setErrorMessage('Por favor ingrese un monto válido.');
      return;
    }

    if (depositCurrency === 'CUP') {
      const minCup = adminSettings.minDepositCup || 100;
      if (amountNum < minCup) {
        setErrorMessage(`El depósito mínimo en CUP es de ${minCup} pesos.`);
        return;
      }
      if (!referenceId.trim()) {
        setErrorMessage('Debes ingresar el ID o Número de Transacción del SMS de Transfermóvil/EnZona.');
        return;
      }
    } else {
      const minUsdt = adminSettings.minDepositUsdt || 5;
      if (amountNum < minUsdt) {
        setErrorMessage(`El depósito mínimo en USDT es de ${minUsdt} USDT.`);
        return;
      }
      if (!txHash.trim()) {
        setErrorMessage('Debes ingresar el Hash (TXID) de la transferencia en USDT.');
        return;
      }
    }

    setIsSubmittingDeposit(true);
    try {
      await submitDepositRequest({
        amount: amountNum,
        currency: depositCurrency,
        paymentMethod: depositCurrency === 'CUP' ? 'transfermovil' : 'usdt',
        referenceId,
        senderPhone,
        senderCard,
        txHash
      });

      setDepositSuccess(true);
      setReferenceId('');
      setTxHash('');
      setTimeout(() => {
        setDepositSuccess(false);
        setActiveTab('history');
      }, 2500);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error al enviar solicitud.');
    } finally {
      setIsSubmittingDeposit(false);
    }
  };

  // Handle Withdrawal
  const handleWithdrawSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const amountNum = parseFloat(withdrawAmount);

    if (isNaN(amountNum) || amountNum <= 0) {
      setErrorMessage('Por favor ingrese un monto válido.');
      return;
    }

    const available = withdrawCurrency === 'CUP' ? wallet.cup : wallet.usdt;
    if (amountNum > available) {
      setErrorMessage(`Saldo insuficiente. Tu saldo disponible es de ${available.toLocaleString()} ${withdrawCurrency}.`);
      return;
    }

    if (withdrawCurrency === 'CUP' && (!destCard || destCard.length < 16)) {
      setErrorMessage('Debes ingresar una tarjeta magnética válida de 16 dígitos (BPA, BANDEC, Banco Metropolitano).');
      return;
    }

    if (withdrawCurrency === 'USDT' && !destCryptoAddress.trim()) {
      setErrorMessage('Debes ingresar una dirección de wallet USDT válida.');
      return;
    }

    setIsSubmittingWithdraw(true);
    try {
      await submitWithdrawalRequest({
        amount: amountNum,
        currency: withdrawCurrency,
        paymentMethod: withdrawCurrency === 'CUP' ? 'transfermovil' : 'usdt',
        senderCard: destCard,
        cryptoAddress: destCryptoAddress
      });

      setWithdrawSuccess(true);
      setDestCard('');
      setDestCryptoAddress('');
      setTimeout(() => {
        setWithdrawSuccess(false);
        setActiveTab('history');
      }, 2500);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error al solicitar el retiro.');
    } finally {
      setIsSubmittingWithdraw(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto p-5 sm:p-7 shadow-2xl border border-slate-200 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header & Balances */}
        <div className="mb-6">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900">Billetera de Apuestas</h2>
              <p className="text-xs text-slate-500">Recargas por Transfermóvil (CUP) y Cripto (USDT)</p>
            </div>
          </div>

          {/* Balance Cards */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-700 to-blue-900 text-white shadow-md relative overflow-hidden">
              <span className="text-[10px] uppercase font-bold text-blue-200 tracking-wider">Saldo Pesos Cubanos</span>
              <div className="text-2xl sm:text-3xl font-black font-mono mt-1">
                ${wallet.cup.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                <span className="text-xs text-blue-300 font-sans font-normal ml-1">CUP</span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-blue-200 mt-2">
                <CreditCard className="w-3.5 h-3.5" />
                <span>Transfermóvil / EnZona</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-700 to-emerald-950 text-white shadow-md relative overflow-hidden">
              <span className="text-[10px] uppercase font-bold text-emerald-200 tracking-wider">Saldo Cripto (Tether)</span>
              <div className="text-2xl sm:text-3xl font-black font-mono mt-1">
                ${wallet.usdt.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                <span className="text-xs text-emerald-300 font-sans font-normal ml-1">USDT</span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-emerald-200 mt-2">
                <Coins className="w-3.5 h-3.5" />
                <span>Red TRC20 / BEP20</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Tabs */}
        <div className="flex border-b border-slate-200 mb-6 gap-2">
          <button
            onClick={() => setActiveTab('deposit')}
            className={`pb-3 px-3 sm:px-4 font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-colors border-b-2 ${
              activeTab === 'deposit'
                ? 'border-emerald-600 text-emerald-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <ArrowDownLeft className="w-4 h-4" />
            <span>Recargar Saldo</span>
          </button>

          <button
            onClick={() => setActiveTab('withdraw')}
            className={`pb-3 px-3 sm:px-4 font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-colors border-b-2 ${
              activeTab === 'withdraw'
                ? 'border-blue-600 text-blue-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <ArrowUpRight className="w-4 h-4" />
            <span>Retirar Ganancias</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`pb-3 px-3 sm:px-4 font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-colors border-b-2 ${
              activeTab === 'history'
                ? 'border-slate-900 text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Historial ({transactions.length})</span>
          </button>
        </div>

        {/* Error banner */}
        {errorMessage && (
          <div className="mb-4 p-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* ===================== TAB 1: RECARGAR (DEPOSIT) ===================== */}
        {activeTab === 'deposit' && (
          <div className="space-y-6">
            {/* Currency Selector */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setDepositCurrency('CUP')}
                className={`flex-1 p-3 rounded-2xl border text-left transition-all ${
                  depositCurrency === 'CUP'
                    ? 'border-blue-600 bg-blue-50/70 text-blue-900 font-bold shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black">🇨🇺 Transfermóvil (CUP)</span>
                  <CreditCard className="w-4 h-4 text-blue-600" />
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">Transferencia directa a tarjeta BANDEC/Metro/BPA</p>
              </button>

              <button
                type="button"
                onClick={() => setDepositCurrency('USDT')}
                className={`flex-1 p-3 rounded-2xl border text-left transition-all ${
                  depositCurrency === 'USDT'
                    ? 'border-emerald-600 bg-emerald-50/70 text-emerald-900 font-bold shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black">🟢 Tether USDT (TRC20)</span>
                  <Coins className="w-4 h-4 text-emerald-600" />
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">Cripto red TRON / Binance / Trust Wallet</p>
              </button>
            </div>

            {/* Deposit Form for CUP via Transfermóvil */}
            {depositCurrency === 'CUP' && (
              <div className="space-y-4">
                {/* Admin Payment Card Details */}
                <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                      Datos de Transferencia Transfermóvil
                    </span>
                    <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full font-mono">
                      {adminSettings.transfermovilBank}
                    </span>
                  </div>

                  <div className="flex items-center justify-between bg-slate-800 p-3 rounded-xl">
                    <div>
                      <span className="text-[10px] text-slate-400 block">Número de Tarjeta Receptora:</span>
                      <span className="text-base sm:text-lg font-black font-mono text-emerald-400 tracking-wider">
                        {adminSettings.transfermovilCard}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(adminSettings.transfermovilCard.replace(/\s+/g, ''), 'card')}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-sm transition-all"
                    >
                      {copiedItem === 'card' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedItem === 'card' ? 'Copiado' : 'Copiar'}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-300 pt-1">
                    <div>
                      <span className="text-slate-400">Titular: </span>
                      <span className="font-bold text-white">{adminSettings.transfermovilName}</span>
                    </div>
                    <div>
                      <span className="text-slate-400">Tel. Notificación: </span>
                      <span className="font-mono text-amber-300 font-bold">{adminSettings.transfermovilPhone}</span>
                    </div>
                  </div>
                </div>

                {/* Instructions Box */}
                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-1.5">
                  <div className="font-bold flex items-center gap-1.5">
                    <Smartphone className="w-4 h-4 text-amber-700" />
                    <span>¿Cómo transferir por Transfermóvil?</span>
                  </div>
                  <ol className="list-decimal list-inside text-[11px] space-y-1 text-amber-800">
                    <li>Abre <strong>Transfermóvil</strong> (o marca <strong>*966#</strong> para BANDEC / Banco Metropolitano / BPA).</li>
                    <li>Selecciona <strong>Transferencias</strong> &gt; <strong>Hacia otra tarjeta</strong> e ingresa el número copiado arriba.</li>
                    <li>Transfiere el importe deseado (mínimo <strong>${adminSettings.minDepositCup} CUP</strong>).</li>
                    <li>Copia el <strong>Número/ID de Transacción</strong> que recibiste en el SMS de confirmación y pégalo abajo.</li>
                  </ol>
                </div>

                {/* Input form */}
                <form onSubmit={handleDepositSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Monto Transferido (CUP) *
                      </label>
                      <input
                        type="number"
                        min={adminSettings.minDepositCup || 50}
                        step="10"
                        value={depositAmount}
                        onChange={(e) => setDepositAmount(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono font-bold text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                        placeholder="Ej: 500"
                        required
                      />
                      <div className="flex gap-1.5 mt-1.5">
                        {[200, 500, 1000, 2000, 5000].map((amt) => (
                          <button
                            key={amt}
                            type="button"
                            onClick={() => setDepositAmount(amt.toString())}
                            className="px-2 py-0.5 bg-slate-100 hover:bg-slate-200 text-[10px] font-bold rounded-lg text-slate-700"
                          >
                            +${amt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        ID / Número de Transacción del SMS *
                      </label>
                      <input
                        type="text"
                        value={referenceId}
                        onChange={(e) => setReferenceId(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                        placeholder="Ej: 98457231 o Ref EnZona"
                        required
                      />
                      <span className="text-[10px] text-slate-400 block mt-1">Aparece en el mensaje de ETECSA / Banco.</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Tu Teléfono Remitente (Opcional)
                      </label>
                      <input
                        type="tel"
                        value={senderPhone}
                        onChange={(e) => setSenderPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-blue-600"
                        placeholder="Ej: +53 52123456"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Tu Tarjeta Emisora (Últimos 4 dígitos)
                      </label>
                      <input
                        type="text"
                        value={senderCard}
                        onChange={(e) => setSenderCard(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-blue-600"
                        placeholder="Ej: 4567"
                        maxLength={16}
                      />
                    </div>
                  </div>

                  {depositSuccess ? (
                    <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-800 text-center font-bold text-sm flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span>¡Solicitud enviada con éxito! El administrador acreditará tus fondos en unos minutos.</span>
                    </div>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmittingDeposit}
                      className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-2xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{isSubmittingDeposit ? 'Enviando Comprobante...' : 'Notificar Pago por Transfermóvil'}</span>
                    </button>
                  )}
                </form>
              </div>
            )}

            {/* Deposit Form for USDT */}
            {depositCurrency === 'USDT' && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
                      Dirección USDT Oficial (TRON TRC20)
                    </span>
                    <span className="text-[10px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded-full font-bold border border-emerald-800">
                      Red: {adminSettings.usdtNetwork}
                    </span>
                  </div>

                  <div className="bg-slate-800 p-3 rounded-xl flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-emerald-300 break-all select-all">
                      {adminSettings.usdtAddress}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(adminSettings.usdtAddress, 'usdt')}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold shrink-0 flex items-center gap-1 shadow-sm transition-all"
                    >
                      {copiedItem === 'usdt' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedItem === 'usdt' ? 'Copiado' : 'Copiar'}</span>
                    </button>
                  </div>

                  <p className="text-[10px] text-slate-400">
                    * Envíe únicamente <strong>USDT por la red TRC20 (TRON)</strong>. Depósito mínimo: <strong>${adminSettings.minDepositUsdt} USDT</strong>.
                  </p>
                </div>

                <form onSubmit={handleDepositSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Monto Enviado (USDT) *
                      </label>
                      <input
                        type="number"
                        min={adminSettings.minDepositUsdt || 5}
                        step="1"
                        value={depositAmount}
                        onChange={(e) => setDepositAmount(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono font-bold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        placeholder="Ej: 20"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Hash de la Transacción (TXID) *
                      </label>
                      <input
                        type="text"
                        value={txHash}
                        onChange={(e) => setTxHash(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        placeholder="Pega el Hash TXID de TronScan o Binance"
                        required
                      />
                    </div>
                  </div>

                  {depositSuccess ? (
                    <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-800 text-center font-bold text-sm flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span>¡Depósito USDT notificado! Se acreditará tras la confirmación de red.</span>
                    </div>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmittingDeposit}
                      className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-2xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{isSubmittingDeposit ? 'Verificando...' : 'Confirmar Depósito USDT'}</span>
                    </button>
                  )}
                </form>
              </div>
            )}
          </div>
        )}

        {/* ===================== TAB 2: RETIRAR (WITHDRAW) ===================== */}
        {activeTab === 'withdraw' && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setWithdrawCurrency('CUP')}
                className={`flex-1 p-3 rounded-2xl border text-left transition-all ${
                  withdrawCurrency === 'CUP'
                    ? 'border-blue-600 bg-blue-50/70 text-blue-900 font-bold shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black">🇨🇺 Retiro a Tarjeta CUP</span>
                  <span className="text-xs font-mono font-bold">${wallet.cup} CUP</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">Transferencia directa a tu tarjeta por Transfermóvil</p>
              </button>

              <button
                type="button"
                onClick={() => setWithdrawCurrency('USDT')}
                className={`flex-1 p-3 rounded-2xl border text-left transition-all ${
                  withdrawCurrency === 'USDT'
                    ? 'border-emerald-600 bg-emerald-50/70 text-emerald-900 font-bold shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black">🟢 Retiro en USDT</span>
                  <span className="text-xs font-mono font-bold">${wallet.usdt} USDT</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">Envío a tu wallet TRC20</p>
              </button>
            </div>

            <form onSubmit={handleWithdrawSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Monto a Retirar ({withdrawCurrency}) *
                </label>
                <input
                  type="number"
                  min="1"
                  max={withdrawCurrency === 'CUP' ? wallet.cup : wallet.usdt}
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono font-bold text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Monto"
                  required
                />
                <span className="text-[11px] text-slate-400 block mt-1">
                  Saldo disponible: {withdrawCurrency === 'CUP' ? `$${wallet.cup} CUP` : `$${wallet.usdt} USDT`}
                </span>
              </div>

              {withdrawCurrency === 'CUP' ? (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Número de Tarjeta Magnética de Destino (16 dígitos) *
                  </label>
                  <input
                    type="text"
                    value={destCard}
                    onChange={(e) => setDestCard(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="9225 xxxx xxxx xxxx"
                    maxLength={19}
                    required
                  />
                  <span className="text-[10px] text-slate-400 block mt-1">
                    El administrador transferirá las ganancias por Transfermóvil a esta tarjeta.
                  </span>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Dirección de tu Billetera USDT (TRC20) *
                  </label>
                  <input
                    type="text"
                    value={destCryptoAddress}
                    onChange={(e) => setDestCryptoAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    placeholder="Ej: T..."
                    required
                  />
                </div>
              )}

              {withdrawSuccess ? (
                <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-800 text-center font-bold text-sm flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>¡Solicitud de retiro procesada! El admin transferirá tus fondos en breve.</span>
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmittingWithdraw || (withdrawCurrency === 'CUP' ? wallet.cup <= 0 : wallet.usdt <= 0)}
                  className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-2xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <ArrowUpRight className="w-4 h-4" />
                  <span>{isSubmittingWithdraw ? 'Procesando...' : 'Solicitar Retiro'}</span>
                </button>
              )}
            </form>
          </div>
        )}

        {/* ===================== TAB 3: HISTORIAL ===================== */}
        {activeTab === 'history' && (
          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {transactions.length === 0 ? (
              <div className="text-center py-10 text-slate-400">
                <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-xs">No tienes movimientos registrados todavía.</p>
              </div>
            ) : (
              transactions.map((tx) => (
                <div 
                  key={tx.id} 
                  className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-white ${
                      tx.type === 'deposit' ? 'bg-emerald-600' : 'bg-blue-600'
                    }`}>
                      {tx.type === 'deposit' ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-900">
                          {tx.type === 'deposit' ? 'Recarga' : 'Retiro'} ({tx.currency})
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {tx.paymentMethod === 'transfermovil' ? 'Transfermóvil' : 'USDT'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400">{tx.createdAt}</p>
                      {tx.referenceId && (
                        <p className="text-[10px] font-mono text-slate-500">Ref: {tx.referenceId}</p>
                      )}
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="font-black font-mono text-sm text-slate-900 block">
                      {tx.type === 'deposit' ? '+' : '-'}${tx.amount.toLocaleString()} {tx.currency}
                    </span>
                    <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold ${
                      tx.status === 'approved' 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : tx.status === 'rejected'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {tx.status === 'approved' ? 'Aprobado' : tx.status === 'rejected' ? 'Rechazado' : 'Pendiente'}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

      </div>
    </div>
  );
}
