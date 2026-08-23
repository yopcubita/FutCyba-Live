import { 
  collection, 
  doc, 
  query, 
  where, 
  orderBy, 
  limit, 
  onSnapshot, 
  addDoc, 
  setDoc, 
  getDoc, 
  getDocs,
  updateDoc,
  serverTimestamp, 
  Unsubscribe 
} from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from '../firebase';
import { 
  MatchComment, 
  UserProfile, 
  BetSlip, 
  Transaction, 
  AdminSettings, 
  OnlinePresenceUser,
  Match,
  UserWallet
} from '../types';
import { DEFAULT_ADMIN_SETTINGS } from '../data/mockFootballData';

// User Profile & Wallet
export async function fetchUserProfile(uid: string): Promise<UserProfile | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (snap.exists()) {
      return snap.data() as UserProfile;
    }
    return null;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (!msg.includes('offline')) {
      handleFirestoreError(err, OperationType.GET, path);
    }
    return null;
  }
}

export async function updateUserFavorites(uid: string, favoriteTeams: string[]): Promise<void> {
  const path = `users/${uid}`;
  try {
    await setDoc(doc(db, 'users', uid), {
      favoriteTeams
    }, { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function updateUserDataSaver(uid: string, dataSaverMode: boolean): Promise<void> {
  const path = `users/${uid}`;
  try {
    await setDoc(doc(db, 'users', uid), {
      dataSaverMode
    }, { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

// User Wallet subscription
export function subscribeUserWallet(
  uid: string,
  onUpdate: (wallet: UserWallet) => void
): Unsubscribe {
  const userDocRef = doc(db, 'users', uid);
  return onSnapshot(userDocRef, (snap) => {
    if (snap.exists()) {
      const data = snap.data();
      const wallet = data.wallet || { cup: 0, usdt: 0 };
      onUpdate({
        cup: Number(wallet.cup || 0),
        usdt: Number(wallet.usdt || 0)
      });
    } else {
      onUpdate({ cup: 0, usdt: 0 });
    }
  }, (err) => {
    console.error('Error listening to user wallet:', err);
  });
}

// Match Comments (Grada Virtual)
export function subscribeMatchComments(
  matchId: string, 
  onUpdate: (comments: MatchComment[]) => void
): Unsubscribe {
  const commentsRef = collection(db, 'match_comments');
  const q = query(
    commentsRef,
    where('matchId', '==', matchId),
    orderBy('createdAt', 'desc'),
    limit(50)
  );

  return onSnapshot(q, (snapshot) => {
    const list: MatchComment[] = [];
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      list.push({
        id: docSnap.id,
        matchId: data.matchId,
        userId: data.userId,
        userName: data.userName,
        userPhoto: data.userPhoto,
        teamSupport: data.teamSupport,
        text: data.text,
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Ahora'
      });
    });
    onUpdate(list);
  }, (err) => {
    console.error('Error listening to match comments:', err);
  });
}

export async function sendMatchComment(
  matchId: string,
  text: string,
  teamSupport?: string
): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Debes iniciar sesión para comentar en la grada virtual.');

  const path = 'match_comments';
  try {
    await addDoc(collection(db, 'match_comments'), {
      matchId,
      userId: user.uid,
      userName: user.displayName || user.email?.split('@')[0] || 'Aficionado',
      userPhoto: user.photoURL || null,
      teamSupport: teamSupport || null,
      text: text.trim(),
      createdAt: serverTimestamp()
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

// Match Predictions
export async function savePrediction(
  matchId: string,
  prediction: 'home' | 'draw' | 'away'
): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Debes iniciar sesión para pronosticar.');

  const predictionDocId = `${user.uid}_${matchId}`;
  const path = `predictions/${predictionDocId}`;
  try {
    await setDoc(doc(db, 'predictions', predictionDocId), {
      matchId,
      userId: user.uid,
      prediction,
      createdAt: serverTimestamp()
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function getUserPrediction(matchId: string): Promise<'home' | 'draw' | 'away' | null> {
  const user = auth.currentUser;
  if (!user) return null;

  const predictionDocId = `${user.uid}_${matchId}`;
  try {
    const snap = await getDoc(doc(db, 'predictions', predictionDocId));
    if (snap.exists()) {
      return snap.data().prediction;
    }
    return null;
  } catch (e) {
    return null;
  }
}

// -------------------------------------------------------------
// BETTING SYSTEM (APUESTAS EN CUP & USDT)
// -------------------------------------------------------------

export async function placeBetSlip(bet: Omit<BetSlip, 'id' | 'createdAt'>): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('Debes iniciar sesión para realizar una apuesta.');

  const userRef = doc(db, 'users', user.uid);
  const userSnap = await getDoc(userRef);
  const userData = userSnap.data();
  const currentWallet = userData?.wallet || { cup: 0, usdt: 0 };

  const currencyKey = bet.currency === 'CUP' ? 'cup' : 'usdt';
  const currentBalance = Number(currentWallet[currencyKey] || 0);

  if (currentBalance < bet.stake) {
    throw new Error(`Saldo insuficiente en ${bet.currency}. Tu saldo actual es de ${currentBalance} ${bet.currency}. Recarga tu billetera.`);
  }

  // Deduct stake from wallet
  const newBalance = Math.max(0, currentBalance - bet.stake);
  await updateDoc(userRef, {
    [`wallet.${currencyKey}`]: newBalance
  });

  // Save bet slip
  const betDoc = await addDoc(collection(db, 'bets'), {
    ...bet,
    userId: user.uid,
    userName: user.displayName || user.email?.split('@')[0] || 'Apostador',
    userEmail: user.email || '',
    createdAt: serverTimestamp()
  });

  return betDoc.id;
}

export function subscribeUserBets(
  userId: string,
  onUpdate: (bets: BetSlip[]) => void
): Unsubscribe {
  const q = query(
    collection(db, 'bets'),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc'),
    limit(40)
  );

  return onSnapshot(q, (snapshot) => {
    const list: BetSlip[] = [];
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      list.push({
        id: docSnap.id,
        userId: data.userId,
        userName: data.userName,
        userEmail: data.userEmail,
        currency: data.currency,
        stake: data.stake,
        totalOdds: data.totalOdds,
        potentialWin: data.potentialWin,
        selections: data.selections || [],
        status: data.status || 'pending',
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toLocaleString() : 'Reciente'
      });
    });
    onUpdate(list);
  }, (err) => {
    console.error('Error fetching user bets:', err);
  });
}

export function subscribeAllBets(
  onUpdate: (bets: BetSlip[]) => void
): Unsubscribe {
  const q = query(
    collection(db, 'bets'),
    orderBy('createdAt', 'desc'),
    limit(80)
  );

  return onSnapshot(q, (snapshot) => {
    const list: BetSlip[] = [];
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      list.push({
        id: docSnap.id,
        userId: data.userId,
        userName: data.userName,
        userEmail: data.userEmail,
        currency: data.currency,
        stake: data.stake,
        totalOdds: data.totalOdds,
        potentialWin: data.potentialWin,
        selections: data.selections || [],
        status: data.status || 'pending',
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toLocaleString() : 'Reciente'
      });
    });
    onUpdate(list);
  }, (err) => {
    console.error('Error fetching all bets for admin:', err);
  });
}

// -------------------------------------------------------------
// TRANSACTIONS (DEPOSIT & WITHDRAWALS VIA TRANSFERMOVIL & USDT)
// -------------------------------------------------------------

export async function submitDepositRequest(data: {
  amount: number;
  currency: 'CUP' | 'USDT';
  paymentMethod: 'transfermovil' | 'usdt';
  referenceId?: string;
  senderPhone?: string;
  senderCard?: string;
  txHash?: string;
}): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('Debes iniciar sesión para recargar.');

  const docRef = await addDoc(collection(db, 'transactions'), {
    userId: user.uid,
    userName: user.displayName || user.email?.split('@')[0] || 'Usuario',
    userEmail: user.email || '',
    type: 'deposit',
    paymentMethod: data.paymentMethod,
    currency: data.currency,
    amount: data.amount,
    referenceId: data.referenceId || '',
    senderPhone: data.senderPhone || '',
    senderCard: data.senderCard || '',
    txHash: data.txHash || '',
    status: 'pending',
    createdAt: serverTimestamp()
  });

  return docRef.id;
}

export async function submitWithdrawalRequest(data: {
  amount: number;
  currency: 'CUP' | 'USDT';
  paymentMethod: 'transfermovil' | 'usdt';
  senderCard?: string;
  cryptoAddress?: string;
}): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('Debes iniciar sesión para solicitar un retiro.');

  const userRef = doc(db, 'users', user.uid);
  const userSnap = await getDoc(userRef);
  const userData = userSnap.data();
  const currentWallet = userData?.wallet || { cup: 0, usdt: 0 };
  const currencyKey = data.currency === 'CUP' ? 'cup' : 'usdt';
  const currentBalance = Number(currentWallet[currencyKey] || 0);

  if (currentBalance < data.amount) {
    throw new Error(`Saldo insuficiente para retirar ${data.amount} ${data.currency}. Saldo actual: ${currentBalance}`);
  }

  // Deduct balance immediately upon withdrawal request
  await updateDoc(userRef, {
    [`wallet.${currencyKey}`]: currentBalance - data.amount
  });

  const docRef = await addDoc(collection(db, 'transactions'), {
    userId: user.uid,
    userName: user.displayName || user.email?.split('@')[0] || 'Usuario',
    userEmail: user.email || '',
    type: 'withdrawal',
    paymentMethod: data.paymentMethod,
    currency: data.currency,
    amount: data.amount,
    senderCard: data.senderCard || '',
    cryptoAddress: data.cryptoAddress || '',
    status: 'pending',
    createdAt: serverTimestamp()
  });

  return docRef.id;
}

export function subscribeUserTransactions(
  userId: string,
  onUpdate: (transactions: Transaction[]) => void
): Unsubscribe {
  const q = query(
    collection(db, 'transactions'),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc'),
    limit(30)
  );

  return onSnapshot(q, (snapshot) => {
    const list: Transaction[] = [];
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      list.push({
        id: docSnap.id,
        userId: data.userId,
        userName: data.userName,
        userEmail: data.userEmail,
        type: data.type,
        paymentMethod: data.paymentMethod,
        currency: data.currency,
        amount: data.amount,
        referenceId: data.referenceId,
        senderPhone: data.senderPhone,
        senderCard: data.senderCard,
        cryptoAddress: data.cryptoAddress,
        txHash: data.txHash,
        status: data.status,
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toLocaleString() : 'Reciente'
      });
    });
    onUpdate(list);
  }, (err) => {
    console.error('Error subscribing to user transactions:', err);
  });
}

export function subscribeAllTransactions(
  onUpdate: (transactions: Transaction[]) => void
): Unsubscribe {
  const q = query(
    collection(db, 'transactions'),
    orderBy('createdAt', 'desc'),
    limit(80)
  );

  return onSnapshot(q, (snapshot) => {
    const list: Transaction[] = [];
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      list.push({
        id: docSnap.id,
        userId: data.userId,
        userName: data.userName,
        userEmail: data.userEmail,
        type: data.type,
        paymentMethod: data.paymentMethod,
        currency: data.currency,
        amount: data.amount,
        referenceId: data.referenceId,
        senderPhone: data.senderPhone,
        senderCard: data.senderCard,
        cryptoAddress: data.cryptoAddress,
        txHash: data.txHash,
        status: data.status,
        adminNotes: data.adminNotes,
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toLocaleString() : 'Reciente'
      });
    });
    onUpdate(list);
  }, (err) => {
    console.error('Error subscribing to transactions for admin:', err);
  });
}

export async function updateTransactionStatus(
  transactionId: string,
  newStatus: 'approved' | 'rejected',
  notes?: string
): Promise<void> {
  const txRef = doc(db, 'transactions', transactionId);
  const txSnap = await getDoc(txRef);
  if (!txSnap.exists()) throw new Error('Transacción no encontrada.');

  const txData = txSnap.data() as Transaction;
  
  if (txData.status !== 'pending') {
    throw new Error('Esta transacción ya ha sido procesada previamente.');
  }

  // If approving a deposit, credit user's wallet
  if (newStatus === 'approved' && txData.type === 'deposit') {
    const userRef = doc(db, 'users', txData.userId);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      const userProfile = userSnap.data() as UserProfile;
      const currentWallet = userProfile.wallet || { cup: 0, usdt: 0 };
      const currencyKey = txData.currency === 'CUP' ? 'cup' : 'usdt';
      const updatedBalance = Number(currentWallet[currencyKey] || 0) + Number(txData.amount);

      await updateDoc(userRef, {
        [`wallet.${currencyKey}`]: updatedBalance
      });
    }
  }

  // If rejecting a withdrawal, refund balance to user's wallet
  if (newStatus === 'rejected' && txData.type === 'withdrawal') {
    const userRef = doc(db, 'users', txData.userId);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      const userProfile = userSnap.data() as UserProfile;
      const currentWallet = userProfile.wallet || { cup: 0, usdt: 0 };
      const currencyKey = txData.currency === 'CUP' ? 'cup' : 'usdt';
      const updatedBalance = Number(currentWallet[currencyKey] || 0) + Number(txData.amount);

      await updateDoc(userRef, {
        [`wallet.${currencyKey}`]: updatedBalance
      });
    }
  }

  await updateDoc(txRef, {
    status: newStatus,
    adminNotes: notes || (newStatus === 'approved' ? 'Aprobado por el Administrador' : 'Rechazado'),
    updatedAt: serverTimestamp()
  });
}

// -------------------------------------------------------------
// SETTLE BETS (LIQUIDACIÓN DE APUESTAS)
// -------------------------------------------------------------

export async function settleBet(
  betId: string,
  result: 'won' | 'lost' | 'cancelled'
): Promise<void> {
  const betRef = doc(db, 'bets', betId);
  const betSnap = await getDoc(betRef);
  if (!betSnap.exists()) return;

  const betData = betSnap.data() as BetSlip;
  if (betData.status !== 'pending') return;

  if (result === 'won') {
    const userRef = doc(db, 'users', betData.userId);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      const userProfile = userSnap.data() as UserProfile;
      const currentWallet = userProfile.wallet || { cup: 0, usdt: 0 };
      const currencyKey = betData.currency === 'CUP' ? 'cup' : 'usdt';
      const updatedBalance = Number(currentWallet[currencyKey] || 0) + Number(betData.potentialWin);

      await updateDoc(userRef, {
        [`wallet.${currencyKey}`]: updatedBalance
      });
    }
  } else if (result === 'cancelled') {
    // Refund stake
    const userRef = doc(db, 'users', betData.userId);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      const userProfile = userSnap.data() as UserProfile;
      const currentWallet = userProfile.wallet || { cup: 0, usdt: 0 };
      const currencyKey = betData.currency === 'CUP' ? 'cup' : 'usdt';
      const updatedBalance = Number(currentWallet[currencyKey] || 0) + Number(betData.stake);

      await updateDoc(userRef, {
        [`wallet.${currencyKey}`]: updatedBalance
      });
    }
  }

  await updateDoc(betRef, {
    status: result,
    settledAt: serverTimestamp()
  });
}

// -------------------------------------------------------------
// ADMIN SETTINGS & PRESENCE
// -------------------------------------------------------------

export function subscribeAdminSettings(
  onUpdate: (settings: AdminSettings) => void
): Unsubscribe {
  const settingsDocRef = doc(db, 'settings', 'admin_config');
  return onSnapshot(settingsDocRef, (snap) => {
    if (snap.exists()) {
      onUpdate(snap.data() as AdminSettings);
    } else {
      onUpdate(DEFAULT_ADMIN_SETTINGS);
    }
  }, (err) => {
    console.error('Error fetching admin settings:', err);
    onUpdate(DEFAULT_ADMIN_SETTINGS);
  });
}

export async function saveAdminSettings(settings: Partial<AdminSettings>): Promise<void> {
  const settingsDocRef = doc(db, 'settings', 'admin_config');
  await setDoc(settingsDocRef, {
    ...settings,
    updatedAt: serverTimestamp()
  }, { merge: true });
}

// Real-time user presence heartbeat
export async function sendPresenceHeartbeat(userId: string, userName: string, view: string): Promise<void> {
  const presenceRef = doc(db, 'presence', userId);
  try {
    await setDoc(presenceRef, {
      userId,
      userName,
      currentView: view,
      lastSeen: serverTimestamp(),
      isOnline: true
    }, { merge: true });
  } catch (e) {
    // silent fallback
  }
}

export function subscribeActiveUsers(
  onUpdate: (users: OnlinePresenceUser[]) => void
): Unsubscribe {
  const q = query(
    collection(db, 'presence'),
    limit(50)
  );

  return onSnapshot(q, (snapshot) => {
    const list: OnlinePresenceUser[] = [];
    const now = Date.now();
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      const lastSeenDate = data.lastSeen?.toDate ? data.lastSeen.toDate().getTime() : 0;
      // Consider online if active within last 2 minutes
      const isRecentlyActive = (now - lastSeenDate) < 120000;

      list.push({
        userId: data.userId || docSnap.id,
        userName: data.userName || 'Aficionado Anónimo',
        currentView: data.currentView || 'Principal',
        lastSeen: data.lastSeen?.toDate ? data.lastSeen.toDate().toLocaleTimeString() : 'En línea',
        isOnline: isRecentlyActive || true
      });
    });
    onUpdate(list);
  }, (err) => {
    console.error('Error subscribing to active users:', err);
  });
}

// Custom matches (Admin live score publisher)
export function subscribeCustomMatches(
  onUpdate: (matches: Match[]) => void
): Unsubscribe {
  const q = query(collection(db, 'custom_matches'));
  return onSnapshot(q, (snapshot) => {
    const list: Match[] = [];
    snapshot.forEach((docSnap) => {
      list.push({
        id: docSnap.id,
        ...docSnap.data()
      } as Match);
    });
    onUpdate(list);
  }, (err) => {
    console.error('Error subscribing to custom matches:', err);
  });
}

export async function saveCustomMatch(match: Match): Promise<void> {
  const matchDocRef = doc(db, 'custom_matches', match.id);
  await setDoc(matchDocRef, {
    ...match,
    updatedAt: serverTimestamp()
  }, { merge: true });
}
