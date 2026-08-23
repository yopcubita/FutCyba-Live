export type LeagueType = 
  | 'cuba_nacional' 
  | 'cuba_seleccion' 
  | 'laliga' 
  | 'premier' 
  | 'serie_a' 
  | 'ligue_1' 
  | 'bundesliga' 
  | 'mls' 
  | 'champions' 
  | 'all';

export interface LeagueMeta {
  id: LeagueType;
  name: string;
  shortName: string;
  country: string;
  flag: string;
  badge: string;
}

export interface MatchEvent {
  id: string;
  minute: number;
  type: 'goal' | 'yellow_card' | 'red_card' | 'sub' | 'penalty' | 'var' | 'highlight';
  team: 'home' | 'away';
  player: string;
  assistPlayer?: string;
  description: string;
  audioText?: string;
}

export interface Player {
  id: string;
  name: string;
  number: number;
  position: 'POR' | 'DEF' | 'MED' | 'DEL';
  isCaptain?: boolean;
}

export interface MatchStats {
  possession: [number, number]; // [home%, away%]
  shots: [number, number];
  shotsOnTarget: [number, number];
  corners: [number, number];
  fouls: [number, number];
  yellowCards: [number, number];
  redCards: [number, number];
  offsides: [number, number];
}

export interface BetOdds {
  home: number;        // 1
  draw: number;        // X
  away: number;        // 2
  over25?: number;     // +2.5 goles
  under25?: number;    // -2.5 goles
  btsYes?: number;     // Ambos marcan SÍ
  btsNo?: number;      // Ambos marcan NO
  double1X?: number;   // 1X
  double12?: number;   // 12
  doubleX2?: number;   // X2
}

export interface Match {
  id: string;
  leagueId: LeagueType;
  leagueName: string;
  leagueBadge: string;
  round: string;
  homeTeam: {
    id: string;
    name: string;
    shortName: string;
    badge: string;
    city?: string;
    score: number;
    penaltyScore?: number;
  };
  awayTeam: {
    id: string;
    name: string;
    shortName: string;
    badge: string;
    city?: string;
    score: number;
    penaltyScore?: number;
  };
  status: 'live' | 'upcoming' | 'finished' | 'halftime';
  currentMinute?: number;
  date: string;
  time: string;
  venue: string;
  city: string;
  referee?: string;
  events: MatchEvent[];
  stats: MatchStats;
  homeLineup: Player[];
  awayLineup: Player[];
  narratorNotes?: string;
  odds?: BetOdds;
  bettingOpen?: boolean;
}

export interface NewsArticle {
  id: string;
  title: string;
  subtitle: string;
  category: 'cuba' | 'legionarios' | 'seleccion' | 'internacional';
  date: string;
  readTime: string;
  author: string;
  imageUrl: string;
  contentMarkdown: string;
  featured?: boolean;
  tags: string[];
}

export interface LegionarioPlayer {
  id: string;
  name: string;
  currentClub: string;
  country: string;
  league: string;
  position: string;
  age: number;
  hometown: string;
  photoUrl: string;
  caps: number;
  goals: number;
  bio: string;
}

export interface StandingRow {
  position: number;
  team: string;
  shortName: string;
  badge: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form: ('W' | 'D' | 'L')[];
}

export interface MatchComment {
  id: string;
  matchId: string;
  userId: string;
  userName: string;
  userPhoto?: string;
  teamSupport?: string;
  text: string;
  createdAt: string;
}

export interface UserWallet {
  cup: number;
  usdt: number;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  role?: 'user' | 'admin';
  wallet?: UserWallet;
  favoriteTeams?: string[];
  dataSaverMode?: boolean;
  lastActive?: any;
  createdAt?: any;
}

export interface BetSelection {
  matchId: string;
  matchTitle: string;
  league: string;
  market: '1x2' | 'over_under' | 'both_score' | 'double_chance';
  selection: string; // '1', 'X', '2', 'Over 2.5', 'Under 2.5', 'BTS Yes', 'BTS No', '1X', '12', 'X2'
  selectionLabel: string;
  odds: number;
  status?: 'pending' | 'won' | 'lost' | 'void';
}

export interface BetSlip {
  id?: string;
  userId: string;
  userName: string;
  userEmail?: string;
  currency: 'CUP' | 'USDT';
  stake: number;
  totalOdds: number;
  potentialWin: number;
  selections: BetSelection[];
  status: 'pending' | 'won' | 'lost' | 'paid' | 'cancelled';
  createdAt?: any;
}

export interface Transaction {
  id?: string;
  userId: string;
  userEmail?: string;
  userName?: string;
  type: 'deposit' | 'withdrawal';
  paymentMethod: 'transfermovil' | 'usdt';
  currency: 'CUP' | 'USDT';
  amount: number;
  referenceId?: string; // Número de transacción de Transfermóvil o ID de EnZona
  senderPhone?: string; // Teléfono del que transfirió
  senderCard?: string;  // Últimos dígitos o tarjeta completa
  cryptoAddress?: string; // Dirección de retiro o destino
  txHash?: string;      // Hash de la transacción en USDT (TRC20)
  status: 'pending' | 'approved' | 'rejected';
  adminNotes?: string;
  createdAt?: any;
}

export interface AdminSettings {
  transfermovilCard: string;
  transfermovilName: string;
  transfermovilBank: string;
  transfermovilPhone: string;
  usdtAddress: string;
  usdtNetwork: string;
  minBetCup: number;
  minBetUsdt: number;
  maxBetCup: number;
  maxBetUsdt: number;
  minDepositCup: number;
  minDepositUsdt: number;
  bettingEnabled: boolean;
  updatedAt?: any;
}

export interface OnlinePresenceUser {
  userId: string;
  userName: string;
  currentView: string;
  lastSeen: any;
  isOnline: boolean;
}
