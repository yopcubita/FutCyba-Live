import { Match, NewsArticle, LegionarioPlayer, StandingRow, LeagueMeta, LeagueType } from '../types';
import { CUBAN_CRESTS, INTERNATIONAL_CRESTS, LEAGUE_BADGES } from './teamBadges';

export const LEAGUES_LIST: LeagueMeta[] = [
  { id: 'all', name: 'Todos los Partidos', shortName: 'Todos', country: 'Global', flag: '⚽', badge: '🌍' },
  { id: 'cuba_nacional', name: 'Campeonato Nacional de Cuba', shortName: 'Liga Cubana', country: 'Cuba', flag: '🇨🇺', badge: LEAGUE_BADGES.cuba_nacional },
  { id: 'cuba_seleccion', name: 'Selección Nacional de Cuba', shortName: 'Selección Cuba', country: 'Cuba', flag: '🇨🇺', badge: LEAGUE_BADGES.cuba_seleccion },
  { id: 'laliga', name: 'LaLiga EA Sports', shortName: 'LaLiga', country: 'España', flag: '🇪🇸', badge: LEAGUE_BADGES.laliga },
  { id: 'premier', name: 'Premier League', shortName: 'Premier', country: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', badge: LEAGUE_BADGES.premier },
  { id: 'serie_a', name: 'Serie A Enilive', shortName: 'Serie A', country: 'Italia', flag: '🇮🇹', badge: LEAGUE_BADGES.serie_a },
  { id: 'ligue_1', name: 'Ligue 1 McDonald’s', shortName: 'Ligue 1', country: 'Francia', flag: '🇫🇷', badge: LEAGUE_BADGES.ligue_1 },
  { id: 'bundesliga', name: 'Bundesliga', shortName: 'Bundesliga', country: 'Alemania', flag: '🇩🇪', badge: LEAGUE_BADGES.bundesliga },
  { id: 'mls', name: 'Major League Soccer', shortName: 'MLS', country: 'Estados Unidos', flag: '🇺🇸', badge: LEAGUE_BADGES.mls },
  { id: 'champions', name: 'UEFA Champions League', shortName: 'Champions', country: 'Europa', flag: '🇪🇺', badge: LEAGUE_BADGES.champions }
];

export const CUBAN_TEAMS = [
  { id: 'lhab', name: 'FC La Habana', shortName: 'LHA', city: 'La Habana', stadium: 'Estadio La Polar', badge: CUBAN_CRESTS.lhab },
  { id: 'stgo', name: 'FC Santiago de Cuba', shortName: 'SCU', city: 'Santiago de Cuba', stadium: 'Estadio Antonio Maceo', badge: CUBAN_CRESTS.stgo },
  { id: 'vcl', name: 'FC Villa Clara', shortName: 'VCL', city: 'Santa Clara', stadium: 'Estadio Camilo Cienfuegos', badge: CUBAN_CRESTS.vcl },
  { id: 'cfg', name: 'FC Cienfuegos', shortName: 'CFG', city: 'Cienfuegos', stadium: 'Estadio Luis Pérez Lozano', badge: CUBAN_CRESTS.cfg },
  { id: 'pri', name: 'FC Pinar del Río', shortName: 'PRI', city: 'Pinar del Río', stadium: 'Estadio Capitán San Luis', badge: CUBAN_CRESTS.pri },
  { id: 'cmg', name: 'FC Camagüey', shortName: 'CMG', city: 'Camagüey', stadium: 'Estadio Patricio Lumumba', badge: CUBAN_CRESTS.cmg },
  { id: 'art', name: 'FC Artemisa', shortName: 'ART', city: 'San Cristóbal', stadium: 'Estadio Grandes Alamedas', badge: CUBAN_CRESTS.art },
  { id: 'gtm', name: 'FC Guantánamo', shortName: 'GTM', city: 'Guantánamo', stadium: 'Estadio Rogelio Palacios', badge: CUBAN_CRESTS.gtm },
  { id: 'hol', name: 'FC Holguín', shortName: 'HOL', city: 'Banes', stadium: 'Estadio Turcios Lima', badge: CUBAN_CRESTS.hol },
  { id: 'ltu', name: 'FC Las Tunas', shortName: 'LTU', city: 'Manatí', stadium: 'Estadio Ovidio Torres', badge: CUBAN_CRESTS.ltu },
  { id: 'cav', name: 'FC Ciego de Ávila', shortName: 'CAV', city: 'Morón', stadium: 'Estadio Sergio Alonso Grandal', badge: CUBAN_CRESTS.cav },
  { id: 'mtz', name: 'FC Matanzas', shortName: 'MTZ', city: 'Calimete', stadium: 'Estadio Mario López', badge: CUBAN_CRESTS.mtz }
];

export const INITIAL_MATCHES: Match[] = [
  // 1. CUBA - CLÁSICO EN VIVO
  {
    id: 'cuba-live-1',
    leagueId: 'cuba_nacional',
    leagueName: 'Campeonato Nacional de Cuba - Clausura',
    leagueBadge: LEAGUE_BADGES.cuba_nacional,
    round: 'Jornada 8',
    homeTeam: {
      id: 'stgo',
      name: 'Santiago de Cuba',
      shortName: 'SCU',
      badge: CUBAN_CRESTS.stgo,
      city: 'Santiago de Cuba',
      score: 2
    },
    awayTeam: {
      id: 'lhab',
      name: 'La Habana',
      shortName: 'LHA',
      badge: CUBAN_CRESTS.lhab,
      city: 'La Habana',
      score: 1
    },
    status: 'live',
    currentMinute: 78,
    date: 'Hoy',
    time: '16:00',
    venue: 'Estadio Antonio Maceo (Sintética)',
    city: 'Santiago de Cuba',
    referee: 'Yadel Martínez (FIFA)',
    narratorNotes: '¡Clásico de las dos capitales! Santiago gana 2-1 con golazo de tiro libre de Christian Flores ante más de 4,000 hinchas en el Antonio Maceo.',
    bettingOpen: true,
    odds: {
      home: 1.38,
      draw: 4.50,
      away: 8.50,
      over25: 1.65,
      under25: 2.10,
      btsYes: 1.75,
      btsNo: 1.95,
      double1X: 1.08,
      double12: 1.18,
      doubleX2: 2.80
    },
    events: [
      {
        id: 'ev-1',
        minute: 18,
        type: 'goal',
        team: 'home',
        player: 'Jorge Villalón',
        assistPlayer: 'Rolando Abreu',
        description: '¡GOOOOOL de Santiago de Cuba! Cabezazo certero tras un centro medido al segundo palo.',
        audioText: '¡Gooool de los Diablos Rojos de Santiago! Apareció Jorge Villalón en el minuto dieciocho con un testarazo implacable.'
      },
      {
        id: 'ev-2',
        minute: 34,
        type: 'yellow_card',
        team: 'away',
        player: 'Edward Puga',
        description: 'Tarjeta amarilla por falta táctica en la mitad de la cancha.',
        audioText: 'Tarjeta amarilla para Edward Puga de La Habana tras cortar el contragolpe.'
      },
      {
        id: 'ev-3',
        minute: 52,
        type: 'goal',
        team: 'away',
        player: 'Roberney Caballero',
        assistPlayer: 'Yasniel Matos',
        description: '¡GOOOOOL de La Habana! Zurdazo raso al rincón derecho.',
        audioText: '¡Empata La Habana! Golazo de Roberney Caballero que enmudece momentáneamente el Antonio Maceo.'
      },
      {
        id: 'ev-4',
        minute: 71,
        type: 'goal',
        team: 'home',
        player: 'Christian Flores',
        description: '¡GOLAAAAZO de tiro libre directo! Superó la barrera por toda la escuadra.',
        audioText: '¡Pero qué joya de gol! ¡Christian Flores la clavó en el ángulo de tiro libre! Veinticuatro metros de pura magia para poner a Santiago arriba dos por uno.'
      }
    ],
    stats: {
      possession: [54, 46],
      shots: [11, 8],
      shotsOnTarget: [6, 4],
      corners: [5, 3],
      fouls: [12, 14],
      yellowCards: [1, 2],
      redCards: [0, 0],
      offsides: [2, 1]
    },
    homeLineup: [
      { id: 'p1', name: 'Nelson Johnston', number: 1, position: 'POR' },
      { id: 'p2', name: 'Erick Rizo', number: 4, position: 'DEF', isCaptain: true },
      { id: 'p3', name: 'Lionis Martínez', number: 3, position: 'DEF' },
      { id: 'p4', name: 'Marlon Sánchez', number: 2, position: 'DEF' },
      { id: 'p5', name: 'Karel Pérez', number: 5, position: 'DEF' },
      { id: 'p6', name: 'Rolando Abreu', number: 8, position: 'MED' },
      { id: 'p7', name: 'Randy Reve', number: 6, position: 'MED' },
      { id: 'p8', name: 'Christian Flores', number: 10, position: 'MED' },
      { id: 'p9', name: 'Jorge Villalón', number: 9, position: 'DEL' },
      { id: 'p10', name: 'Pablo Labrada', number: 11, position: 'DEL' },
      { id: 'p11', name: 'Brian Savigne', number: 7, position: 'DEL' }
    ],
    awayLineup: [
      { id: 'a1', name: 'Danilo Baró', number: 1, position: 'POR' },
      { id: 'a2', name: 'Yosel Piedra', number: 4, position: 'DEF', isCaptain: true },
      { id: 'a3', name: 'Alejandro Delgado', number: 3, position: 'DEF' },
      { id: 'a4', name: 'Dariel Morejón', number: 2, position: 'DEF' },
      { id: 'a5', name: 'Edward Puga', number: 5, position: 'MED' },
      { id: 'a6', name: 'Osniel Ramos', number: 8, position: 'MED' },
      { id: 'a7', name: 'Yasniel Matos', number: 11, position: 'MED' },
      { id: 'a8', name: 'Roberney Caballero', number: 7, position: 'DEL' },
      { id: 'a9', name: 'Allan Pérez', number: 9, position: 'DEL' }
    ]
  },

  // 2. SELECCIÓN DE CUBA
  {
    id: 'cuba-selec-1',
    leagueId: 'cuba_seleccion',
    leagueName: 'Concacaf Nations League - Liga A',
    leagueBadge: LEAGUE_BADGES.cuba_seleccion,
    round: 'Fase de Grupos',
    homeTeam: {
      id: 'cuba-nt',
      name: 'Cuba',
      shortName: 'CUB',
      badge: INTERNATIONAL_CRESTS['cuba-nt'],
      score: 1
    },
    awayTeam: {
      id: 'jam-nt',
      name: 'Jamaica',
      shortName: 'JAM',
      badge: INTERNATIONAL_CRESTS['jam-nt'],
      score: 1
    },
    status: 'finished',
    date: 'Ayer',
    time: '20:00',
    venue: 'Estadio Antonio Maceo (Sede FIFA Cuba)',
    city: 'Santiago de Cuba',
    referee: 'Said Martínez (Honduras)',
    narratorNotes: 'Histórico empate de Los Leones del Caribe con golazo de Luis Paradela y paradas salvadoras de Raiko Arozarena.',
    bettingOpen: true,
    odds: {
      home: 4.80,
      draw: 3.40,
      away: 1.70,
      over25: 2.05,
      under25: 1.70,
      btsYes: 1.90,
      btsNo: 1.80,
      double1X: 2.05,
      double12: 1.28,
      doubleX2: 1.15
    },
    events: [
      { id: 'sc-1', minute: 23, type: 'goal', team: 'home', player: 'Luis Paradela', assistPlayer: 'Onel Hernández', description: 'Remate fulminante desde el borde del área grande.' },
      { id: 'sc-2', minute: 61, type: 'goal', team: 'away', player: 'Michail Antonio', description: 'Cabezazo potente al palo más lejano.' }
    ],
    stats: {
      possession: [42, 58],
      shots: [9, 16],
      shotsOnTarget: [4, 7],
      corners: [3, 8],
      fouls: [16, 11],
      yellowCards: [3, 1],
      redCards: [0, 0],
      offsides: [1, 3]
    },
    homeLineup: [
      { id: 'c1', name: 'Raiko Arozarena', number: 1, position: 'POR' },
      { id: 'c2', name: 'Carlos Vázquez (Cavafe)', number: 2, position: 'DEF' },
      { id: 'c3', name: 'Yosel Piedra', number: 4, position: 'DEF', isCaptain: true },
      { id: 'c4', name: 'Dariel Morejón', number: 3, position: 'DEF' },
      { id: 'c5', name: 'Karel Espino', number: 6, position: 'MED' },
      { id: 'c6', name: 'Dairon Reyes', number: 10, position: 'MED' },
      { id: 'c7', name: 'Onel Hernández', number: 11, position: 'DEL' },
      { id: 'c8', name: 'Luis Paradela', number: 7, position: 'DEL' },
      { id: 'c9', name: 'Maykel Reyes', number: 9, position: 'DEL' }
    ],
    awayLineup: [
      { id: 'j1', name: 'Andre Blake', number: 1, position: 'POR', isCaptain: true },
      { id: 'j2', name: 'Damion Lowe', number: 3, position: 'DEF' },
      { id: 'j3', name: 'Ethan Pinnock', number: 5, position: 'DEF' },
      { id: 'j4', name: 'Bobby Decordova-Reid', number: 14, position: 'MED' },
      { id: 'j5', name: 'Michail Antonio', number: 9, position: 'DEL' }
    ]
  },

  // 3. LA LIGA ESPAÑOLA (Real Madrid vs Barcelona)
  {
    id: 'laliga-elclasico',
    leagueId: 'laliga',
    leagueName: 'LaLiga EA Sports',
    leagueBadge: LEAGUE_BADGES.laliga,
    round: 'Jornada 29 - El Clásico',
    homeTeam: {
      id: 'rma',
      name: 'Real Madrid',
      shortName: 'RMA',
      badge: INTERNATIONAL_CRESTS.rma,
      city: 'Madrid',
      score: 3
    },
    awayTeam: {
      id: 'fcb',
      name: 'FC Barcelona',
      shortName: 'FCB',
      badge: INTERNATIONAL_CRESTS.fcb,
      city: 'Barcelona',
      score: 2
    },
    status: 'live',
    currentMinute: 84,
    date: 'Hoy',
    time: '21:00',
    venue: 'Estadio Santiago Bernabéu',
    city: 'Madrid',
    referee: 'Soto Grado',
    narratorNotes: '¡El Clásico vibrante en el Bernabéu! Bellingham y Mbappé marcan para el Madrid mientras Lamine Yamal deslumbra para el Barça.',
    bettingOpen: true,
    odds: {
      home: 1.95,
      draw: 3.75,
      away: 3.60,
      over25: 1.55,
      under25: 2.35,
      btsYes: 1.48,
      btsNo: 2.45,
      double1X: 1.25,
      double12: 1.25,
      doubleX2: 1.80
    },
    events: [
      { id: 'rma-1', minute: 12, type: 'goal', team: 'home', player: 'Kylian Mbappé', assistPlayer: 'Vinícius Jr', description: 'Definición cruzada ante Ter Stegen.' },
      { id: 'fcb-1', minute: 29, type: 'goal', team: 'away', player: 'Lamine Yamal', description: 'Zurdazo imparable a la escuadra desde el vértice del área.' },
      { id: 'rma-2', minute: 58, type: 'goal', team: 'home', player: 'Vinícius Jr', description: 'Gran jugada individual y remate ajustado al poste.' },
      { id: 'fcb-2', minute: 69, type: 'goal', team: 'away', player: 'Robert Lewandowski', description: 'Remate de cabeza a centro de Raphinha.' },
      { id: 'rma-3', minute: 81, type: 'goal', team: 'home', player: 'Jude Bellingham', description: 'Apareció en el segundo palo para empujarla tras rebote.' }
    ],
    stats: {
      possession: [48, 52],
      shots: [15, 13],
      shotsOnTarget: [7, 6],
      corners: [6, 5],
      fouls: [10, 12],
      yellowCards: [2, 3],
      redCards: [0, 0],
      offsides: [3, 2]
    },
    homeLineup: [
      { id: 'rm1', name: 'Thibaut Courtois', number: 1, position: 'POR' },
      { id: 'rm2', name: 'Dani Carvajal', number: 2, position: 'DEF' },
      { id: 'rm3', name: 'Antonio Rüdiger', number: 22, position: 'DEF' },
      { id: 'rm4', name: 'Éder Militão', number: 3, position: 'DEF' },
      { id: 'rm5', name: 'Ferland Mendy', number: 23, position: 'DEF' },
      { id: 'rm6', name: 'Federico Valverde', number: 8, position: 'MED' },
      { id: 'rm7', name: 'Aurélien Tchouaméni', number: 14, position: 'MED' },
      { id: 'rm8', name: 'Jude Bellingham', number: 5, position: 'MED' },
      { id: 'rm9', name: 'Rodrygo Goes', number: 11, position: 'DEL' },
      { id: 'rm10', name: 'Kylian Mbappé', number: 9, position: 'DEL' },
      { id: 'rm11', name: 'Vinícius Jr', number: 7, position: 'DEL' }
    ],
    awayLineup: [
      { id: 'fc1', name: 'Marc-André ter Stegen', number: 1, position: 'POR' },
      { id: 'fc2', name: 'Jules Koundé', number: 23, position: 'DEF' },
      { id: 'fc3', name: 'Pau Cubarsí', number: 2, position: 'DEF' },
      { id: 'fc4', name: 'Íñigo Martínez', number: 5, position: 'DEF' },
      { id: 'fc5', name: 'Alejandro Balde', number: 3, position: 'DEF' },
      { id: 'fc6', name: 'Marc Casadó', number: 17, position: 'MED' },
      { id: 'fc7', name: 'Pedri González', number: 8, position: 'MED' },
      { id: 'fc8', name: 'Dani Olmo', number: 20, position: 'MED' },
      { id: 'fc9', name: 'Lamine Yamal', number: 19, position: 'DEL' },
      { id: 'fc10', name: 'Robert Lewandowski', number: 9, position: 'DEL' },
      { id: 'fc11', name: 'Raphinha', number: 11, position: 'DEL' }
    ]
  },

  // 4. PREMIER LEAGUE (Manchester City vs Liverpool)
  {
    id: 'premier-mci-liv',
    leagueId: 'premier',
    leagueName: 'Premier League',
    leagueBadge: LEAGUE_BADGES.premier,
    round: 'Jornada 29',
    homeTeam: {
      id: 'mci',
      name: 'Manchester City',
      shortName: 'MCI',
      badge: INTERNATIONAL_CRESTS.mci,
      city: 'Manchester',
      score: 2
    },
    awayTeam: {
      id: 'liv',
      name: 'Liverpool',
      shortName: 'LIV',
      badge: INTERNATIONAL_CRESTS.liv,
      city: 'Liverpool',
      score: 2
    },
    status: 'live',
    currentMinute: 65,
    date: 'Hoy',
    time: '17:30',
    venue: 'Etihad Stadium',
    city: 'Manchester',
    referee: 'Anthony Taylor',
    narratorNotes: 'Duelo por la cima de la Premier League a máxima intensidad en el Etihad.',
    bettingOpen: true,
    odds: {
      home: 2.10,
      draw: 3.60,
      away: 3.20,
      over25: 1.50,
      under25: 2.40,
      btsYes: 1.42,
      btsNo: 2.65,
      double1X: 1.30,
      double12: 1.25,
      doubleX2: 1.68
    },
    events: [
      { id: 'pl-1', minute: 15, type: 'goal', team: 'home', player: 'Erling Haaland', assistPlayer: 'Kevin De Bruyne', description: 'Potente remate de zurda al primer palo.' },
      { id: 'pl-2', minute: 38, type: 'goal', team: 'away', player: 'Mohamed Salah', description: 'Definición sutil picando el balón sobre Ederson.' },
      { id: 'pl-3', minute: 51, type: 'goal', team: 'away', player: 'Luis Díaz', description: 'Disparo cruzado tras gran diagonal.' },
      { id: 'pl-4', minute: 62, type: 'goal', team: 'home', player: 'Phil Foden', description: 'Volea imparable al borde del área grande.' }
    ],
    stats: {
      possession: [58, 42],
      shots: [14, 11],
      shotsOnTarget: [6, 5],
      corners: [7, 4],
      fouls: [9, 13],
      yellowCards: [1, 2],
      redCards: [0, 0],
      offsides: [1, 2]
    },
    homeLineup: [
      { id: 'mc1', name: 'Ederson', number: 31, position: 'POR' },
      { id: 'mc2', name: 'Kyle Walker', number: 2, position: 'DEF' },
      { id: 'mc3', name: 'Rúben Dias', number: 3, position: 'DEF' },
      { id: 'mc4', name: 'Manuel Akanji', number: 25, position: 'DEF' },
      { id: 'mc5', name: 'Joško Gvardiol', number: 24, position: 'DEF' },
      { id: 'mc6', name: 'Rodri Hernández', number: 16, position: 'MED' },
      { id: 'mc7', name: 'Kevin De Bruyne', number: 17, position: 'MED', isCaptain: true },
      { id: 'mc8', name: 'Bernardo Silva', number: 20, position: 'MED' },
      { id: 'mc9', name: 'Phil Foden', number: 47, position: 'DEL' },
      { id: 'mc10', name: 'Erling Haaland', number: 9, position: 'DEL' },
      { id: 'mc11', name: 'Jeremy Doku', number: 11, position: 'DEL' }
    ],
    awayLineup: [
      { id: 'lv1', name: 'Alisson Becker', number: 1, position: 'POR' },
      { id: 'lv2', name: 'Trent Alexander-Arnold', number: 66, position: 'DEF' },
      { id: 'lv3', name: 'Virgil van Dijk', number: 4, position: 'DEF', isCaptain: true },
      { id: 'lv4', name: 'Ibrahima Konaté', number: 5, position: 'DEF' },
      { id: 'lv5', name: 'Andrew Robertson', number: 26, position: 'DEF' },
      { id: 'lv6', name: 'Ryan Gravenberch', number: 38, position: 'MED' },
      { id: 'lv7', name: 'Alexis Mac Allister', number: 10, position: 'MED' },
      { id: 'lv8', name: 'Dominik Szoboszlai', number: 8, position: 'MED' },
      { id: 'lv9', name: 'Mohamed Salah', number: 11, position: 'DEL' },
      { id: 'lv10', name: 'Darwin Núñez', number: 9, position: 'DEL' },
      { id: 'lv11', name: 'Luis Díaz', number: 7, position: 'DEL' }
    ]
  },

  // 5. SERIE A (Inter de Milán vs Juventus - Derby d'Italia)
  {
    id: 'seriea-int-juv',
    leagueId: 'serie_a',
    leagueName: 'Serie A Enilive',
    leagueBadge: LEAGUE_BADGES.serie_a,
    round: 'Jornada 27 - Derby d’Italia',
    homeTeam: {
      id: 'int',
      name: 'Inter de Milán',
      shortName: 'INT',
      badge: INTERNATIONAL_CRESTS.int,
      city: 'Milán',
      score: 1
    },
    awayTeam: {
      id: 'juv',
      name: 'Juventus',
      shortName: 'JUV',
      badge: INTERNATIONAL_CRESTS.juv,
      city: 'Turín',
      score: 0
    },
    status: 'upcoming',
    date: 'Mañana',
    time: '20:45',
    venue: 'Stadio Giuseppe Meazza (San Siro)',
    city: 'Milán',
    referee: 'Daniele Doveri',
    narratorNotes: 'El Clásico de Italia. Lautaro Martínez lidera al conjunto nerazzurro ante la Vecchia Signora.',
    bettingOpen: true,
    odds: {
      home: 1.85,
      draw: 3.40,
      away: 4.20,
      over25: 1.95,
      under25: 1.80,
      btsYes: 1.85,
      btsNo: 1.88,
      double1X: 1.20,
      double12: 1.28,
      doubleX2: 1.88
    },
    events: [],
    stats: {
      possession: [50, 50],
      shots: [0, 0],
      shotsOnTarget: [0, 0],
      corners: [0, 0],
      fouls: [0, 0],
      yellowCards: [0, 0],
      redCards: [0, 0],
      offsides: [0, 0]
    },
    homeLineup: [
      { id: 'in1', name: 'Yann Sommer', number: 1, position: 'POR' },
      { id: 'in2', name: 'Benjamin Pavard', number: 28, position: 'DEF' },
      { id: 'in3', name: 'Alessandro Bastoni', number: 95, position: 'DEF' },
      { id: 'in4', name: 'Nicolò Barella', number: 23, position: 'MED' },
      { id: 'in5', name: 'Hakan Çalhanoğlu', number: 20, position: 'MED' },
      { id: 'in6', name: 'Lautaro Martínez', number: 10, position: 'DEL', isCaptain: true },
      { id: 'in7', name: 'Marcus Thuram', number: 9, position: 'DEL' }
    ],
    awayLineup: [
      { id: 'jv1', name: 'Michele Di Gregorio', number: 29, position: 'POR' },
      { id: 'jv2', name: 'Bremer', number: 3, position: 'DEF' },
      { id: 'jv3', name: 'Manuel Locatelli', number: 5, position: 'MED' },
      { id: 'jv4', name: 'Teun Koopmeiners', number: 8, position: 'MED' },
      { id: 'jv5', name: 'Dušan Vlahović', number: 9, position: 'DEL' },
      { id: 'jv6', name: 'Kenan Yıldız', number: 10, position: 'DEL' }
    ]
  },

  // 6. LIGUE 1 (Paris Saint-Germain vs Olympique de Marseille)
  {
    id: 'ligue1-psg-om',
    leagueId: 'ligue_1',
    leagueName: 'Ligue 1 McDonald’s',
    leagueBadge: LEAGUE_BADGES.ligue_1,
    round: 'Jornada 26 - Le Classique',
    homeTeam: {
      id: 'psg',
      name: 'Paris Saint-Germain',
      shortName: 'PSG',
      badge: INTERNATIONAL_CRESTS.psg,
      city: 'París',
      score: 3
    },
    awayTeam: {
      id: 'om',
      name: 'Olympique de Marseille',
      shortName: 'OM',
      badge: INTERNATIONAL_CRESTS.om,
      city: 'Marsella',
      score: 0
    },
    status: 'finished',
    date: 'Ayer',
    time: '21:00',
    venue: 'Parc des Princes',
    city: 'París',
    referee: 'Clément Turpin',
    narratorNotes: 'Contundente triunfo parisino con doblete de Bradley Barcola y recital de Vitinha en la medular.',
    bettingOpen: true,
    odds: {
      home: 1.45,
      draw: 4.60,
      away: 6.20,
      over25: 1.50,
      under25: 2.45,
      btsYes: 1.65,
      btsNo: 2.15,
      double1X: 1.10,
      double12: 1.17,
      doubleX2: 2.60
    },
    events: [
      { id: 'lg-1', minute: 7, type: 'goal', team: 'home', player: 'João Neves', description: 'Remate raso tras pase filtrado' },
      { id: 'lg-2', minute: 29, type: 'goal', team: 'home', player: 'Bradley Barcola', description: 'Definición a palo cambiado' },
      { id: 'lg-3', minute: 75, type: 'goal', team: 'home', player: 'Ousmane Dembélé', description: 'Gran jugada personal por la banda derecha' }
    ],
    stats: {
      possession: [65, 35],
      shots: [18, 5],
      shotsOnTarget: [9, 2],
      corners: [8, 2],
      fouls: [8, 14],
      yellowCards: [1, 3],
      redCards: [0, 1],
      offsides: [2, 1]
    },
    homeLineup: [
      { id: 'p1', name: 'Gianluigi Donnarumma', number: 1, position: 'POR' },
      { id: 'p2', name: 'Achraf Hakimi', number: 2, position: 'DEF' },
      { id: 'p3', name: 'Marquinhos', number: 5, position: 'DEF', isCaptain: true },
      { id: 'p4', name: 'Willian Pacho', number: 51, position: 'DEF' },
      { id: 'p5', name: 'Nuno Mendes', number: 25, position: 'DEF' },
      { id: 'p6', name: 'Vitinha', number: 17, position: 'MED' },
      { id: 'p7', name: 'João Neves', number: 87, position: 'MED' },
      { id: 'p8', name: 'Warren Zaïre-Emery', number: 33, position: 'MED' },
      { id: 'p9', name: 'Ousmane Dembélé', number: 10, position: 'DEL' },
      { id: 'p10', name: 'Bradley Barcola', number: 29, position: 'DEL' }
    ],
    awayLineup: [
      { id: 'm1', name: 'Gerónimo Rulli', number: 1, position: 'POR' },
      { id: 'm2', name: 'Leonardo Balerdi', number: 5, position: 'DEF', isCaptain: true },
      { id: 'm3', name: 'Pierre-Emile Højbjerg', number: 23, position: 'MED' },
      { id: 'm4', name: 'Mason Greenwood', number: 10, position: 'DEL' },
      { id: 'm5', name: 'Elye Wahi', number: 9, position: 'DEL' }
    ]
  },

  // 7. BUNDESLIGA (Bayern Múnich vs Bayer Leverkusen)
  {
    id: 'bundes-bay-lev',
    leagueId: 'bundesliga',
    leagueName: 'Bundesliga',
    leagueBadge: LEAGUE_BADGES.bundesliga,
    round: 'Jornada 25',
    homeTeam: {
      id: 'bay',
      name: 'Bayern Múnich',
      shortName: 'BAY',
      badge: INTERNATIONAL_CRESTS.bay,
      city: 'Múnich',
      score: 2
    },
    awayTeam: {
      id: 'lev',
      name: 'Bayer Leverkusen',
      shortName: 'B04',
      badge: INTERNATIONAL_CRESTS.lev,
      city: 'Leverkusen',
      score: 1
    },
    status: 'upcoming',
    date: 'Sábado',
    time: '18:30',
    venue: 'Allianz Arena',
    city: 'Múnich',
    referee: 'Felix Zwayer',
    narratorNotes: 'Batalla táctica entre Harry Kane / Musiala y Florian Wirtz / Xabi Alonso por el Meisterschale.',
    bettingOpen: true,
    odds: {
      home: 1.78,
      draw: 3.90,
      away: 4.10,
      over25: 1.45,
      under25: 2.60,
      btsYes: 1.50,
      btsNo: 2.40,
      double1X: 1.22,
      double12: 1.22,
      doubleX2: 1.95
    },
    events: [],
    stats: {
      possession: [50, 50],
      shots: [0, 0],
      shotsOnTarget: [0, 0],
      corners: [0, 0],
      fouls: [0, 0],
      yellowCards: [0, 0],
      redCards: [0, 0],
      offsides: [0, 0]
    },
    homeLineup: [
      { id: 'by1', name: 'Manuel Neuer', number: 1, position: 'POR', isCaptain: true },
      { id: 'by2', name: 'Dayot Upamecano', number: 2, position: 'DEF' },
      { id: 'by3', name: 'Kim Min-jae', number: 3, position: 'DEF' },
      { id: 'by4', name: 'Joshua Kimmich', number: 6, position: 'MED' },
      { id: 'by5', name: 'Jamal Musiala', number: 42, position: 'MED' },
      { id: 'by6', name: 'Michael Olise', number: 17, position: 'DEL' },
      { id: 'by7', name: 'Harry Kane', number: 9, position: 'DEL' }
    ],
    awayLineup: [
      { id: 'lv1', name: 'Lukáš Hrádecký', number: 1, position: 'POR', isCaptain: true },
      { id: 'lv2', name: 'Jonathan Tah', number: 4, position: 'DEF' },
      { id: 'lv3', name: 'Jeremie Frimpong', number: 30, position: 'DEF' },
      { id: 'lv4', name: 'Granit Xhaka', number: 34, position: 'MED' },
      { id: 'lv5', name: 'Florian Wirtz', number: 10, position: 'MED' },
      { id: 'lv6', name: 'Victor Boniface', number: 22, position: 'DEL' }
    ]
  },

  // 8. MLS (Inter Miami CF vs LA Galaxy)
  {
    id: 'mls-mia-lag',
    leagueId: 'mls',
    leagueName: 'Major League Soccer',
    leagueBadge: LEAGUE_BADGES.mls,
    round: 'Semana 6',
    homeTeam: {
      id: 'mia',
      name: 'Inter Miami CF',
      shortName: 'MIA',
      badge: INTERNATIONAL_CRESTS.mia,
      city: 'Fort Lauderdale',
      score: 3
    },
    awayTeam: {
      id: 'lag',
      name: 'LA Galaxy',
      shortName: 'LAG',
      badge: INTERNATIONAL_CRESTS.lag,
      city: 'Los Ángeles',
      score: 1
    },
    status: 'finished',
    date: 'Ayer',
    time: '19:30',
    venue: 'Chase Stadium',
    city: 'Fort Lauderdale, Florida',
    referee: 'Armando Villarreal',
    narratorNotes: 'Show total de Lionel Messi con 2 asistencias y un gol de tiro libre antológico acompañado por Luis Suárez.',
    bettingOpen: true,
    odds: {
      home: 1.62,
      draw: 4.10,
      away: 4.75,
      over25: 1.40,
      under25: 2.80,
      btsYes: 1.48,
      btsNo: 2.45,
      double1X: 1.16,
      double12: 1.20,
      doubleX2: 2.15
    },
    events: [
      { id: 'ml-1', minute: 14, type: 'goal', team: 'home', player: 'Luis Suárez', assistPlayer: 'Lionel Messi', description: 'Toque colocado a pase milimétrico de Messi.' },
      { id: 'ml-2', minute: 39, type: 'goal', team: 'away', player: 'Gabriel Pec', description: 'Remate potente al primer poste.' },
      { id: 'ml-3', minute: 67, type: 'goal', team: 'home', player: 'Lionel Messi', description: 'Golazo de tiro libre directo a 26 metros de distancia.' },
      { id: 'ml-4', minute: 88, type: 'goal', team: 'home', player: 'Jordi Alba', assistPlayer: 'Lionel Messi', description: 'Llegada sorpresiva por el lateral izquierdo.' }
    ],
    stats: {
      possession: [62, 38],
      shots: [16, 9],
      shotsOnTarget: [8, 4],
      corners: [6, 3],
      fouls: [7, 12],
      yellowCards: [1, 2],
      redCards: [0, 0],
      offsides: [2, 1]
    },
    homeLineup: [
      { id: 'im1', name: 'Drake Callender', number: 1, position: 'POR' },
      { id: 'im2', name: 'Marcelo Weigandt', number: 57, position: 'DEF' },
      { id: 'im3', name: 'Tomás Avilés', number: 6, position: 'DEF' },
      { id: 'im4', name: 'David Martínez', number: 14, position: 'DEF' },
      { id: 'im5', name: 'Jordi Alba', number: 18, position: 'DEF' },
      { id: 'im6', name: 'Sergio Busquets', number: 5, position: 'MED' },
      { id: 'im7', name: 'Federico Redondo', number: 55, position: 'MED' },
      { id: 'im8', name: 'Julian Gressel', number: 24, position: 'MED' },
      { id: 'im9', name: 'Lionel Messi', number: 10, position: 'DEL', isCaptain: true },
      { id: 'im10', name: 'Luis Suárez', number: 9, position: 'DEL' },
      { id: 'im11', name: 'Robert Taylor', number: 16, position: 'DEL' }
    ],
    awayLineup: [
      { id: 'lg1', name: 'John McCarthy', number: 77, position: 'POR' },
      { id: 'lg2', name: 'Maya Yoshida', number: 4, position: 'DEF', isCaptain: true },
      { id: 'lg3', name: 'Riqui Puig', number: 10, position: 'MED' },
      { id: 'lg4', name: 'Gabriel Pec', number: 11, position: 'DEL' },
      { id: 'lg5', name: 'Dejan Joveljić', number: 9, position: 'DEL' }
    ]
  },

  // 9. UEFA CHAMPIONS LEAGUE (Real Madrid vs Manchester City)
  {
    id: 'ucl-rma-mci',
    leagueId: 'champions',
    leagueName: 'UEFA Champions League',
    leagueBadge: LEAGUE_BADGES.champions,
    round: 'Cuartos de Final',
    homeTeam: {
      id: 'rma',
      name: 'Real Madrid',
      shortName: 'RMA',
      badge: INTERNATIONAL_CRESTS.rma,
      city: 'Madrid',
      score: 0
    },
    awayTeam: {
      id: 'mci',
      name: 'Manchester City',
      shortName: 'MCI',
      badge: INTERNATIONAL_CRESTS.mci,
      city: 'Manchester',
      score: 0
    },
    status: 'upcoming',
    date: 'Próximo Miércoles',
    time: '21:00',
    venue: 'Estadio Santiago Bernabéu',
    city: 'Madrid',
    referee: 'Szymon Marciniak',
    narratorNotes: 'El choque más esperado del fútbol europeo entre los dos últimos campeones de la Orejona.',
    bettingOpen: true,
    odds: {
      home: 2.45,
      draw: 3.50,
      away: 2.75,
      over25: 1.60,
      under25: 2.25,
      btsYes: 1.52,
      btsNo: 2.35,
      double1X: 1.42,
      double12: 1.28,
      doubleX2: 1.50
    },
    events: [],
    stats: {
      possession: [50, 50],
      shots: [0, 0],
      shotsOnTarget: [0, 0],
      corners: [0, 0],
      fouls: [0, 0],
      yellowCards: [0, 0],
      redCards: [0, 0],
      offsides: [0, 0]
    },
    homeLineup: [],
    awayLineup: []
  },

  // 10. CUBA - VILLA CLARA VS CIENFUEGOS
  {
    id: 'cuba-nacional-2',
    leagueId: 'cuba_nacional',
    leagueName: 'Campeonato Nacional de Cuba',
    leagueBadge: LEAGUE_BADGES.cuba_nacional,
    round: 'Jornada 8',
    homeTeam: {
      id: 'vcl',
      name: 'Villa Clara',
      shortName: 'VCL',
      badge: CUBAN_CRESTS.vcl,
      city: 'Santa Clara',
      score: 3
    },
    awayTeam: {
      id: 'cfg',
      name: 'Cienfuegos',
      shortName: 'CFG',
      badge: CUBAN_CRESTS.cfg,
      city: 'Cienfuegos',
      score: 1
    },
    status: 'finished',
    date: 'Ayer',
    time: '15:30',
    venue: 'Estadio Camilo Cienfuegos (Zulueta)',
    city: 'Zulueta',
    bettingOpen: true,
    odds: {
      home: 1.70,
      draw: 3.50,
      away: 4.50,
      over25: 1.85,
      under25: 1.85,
      btsYes: 1.80,
      btsNo: 1.90,
      double1X: 1.16,
      double12: 1.25,
      doubleX2: 2.00
    },
    events: [
      { id: 'e-vc1', minute: 12, type: 'goal', team: 'home', player: 'Lázaro Tuero', description: 'Gol de cabeza tras tiro de esquina' },
      { id: 'e-vc2', minute: 40, type: 'goal', team: 'away', player: 'Neisser Sandó', description: 'Definición cruzada en mano a mano' },
      { id: 'e-vc3', minute: 67, type: 'goal', team: 'home', player: 'Roberney Betancourt', description: 'Remate potente desde fuera del área' },
      { id: 'e-vc4', minute: 89, type: 'goal', team: 'home', player: 'Yordan Santa Cruz', description: 'Contragolpe letal' }
    ],
    stats: {
      possession: [56, 44],
      shots: [14, 6],
      shotsOnTarget: [8, 3],
      corners: [7, 2],
      fouls: [11, 15],
      yellowCards: [2, 3],
      redCards: [0, 1],
      offsides: [3, 0]
    },
    homeLineup: [],
    awayLineup: []
  }
];

export const CUBAN_STANDINGS: StandingRow[] = [
  { position: 1, team: 'FC Santiago de Cuba', shortName: 'SCU', badge: CUBAN_CRESTS.stgo, played: 7, won: 5, drawn: 1, lost: 1, goalsFor: 14, goalsAgainst: 5, goalDifference: 9, points: 16, form: ['W', 'W', 'D', 'W', 'W'] },
  { position: 2, team: 'FC La Habana', shortName: 'LHA', badge: CUBAN_CRESTS.lhab, played: 7, won: 4, drawn: 2, lost: 1, goalsFor: 12, goalsAgainst: 6, goalDifference: 6, points: 14, form: ['W', 'D', 'W', 'W', 'L'] },
  { position: 3, team: 'FC Villa Clara', shortName: 'VCL', badge: CUBAN_CRESTS.vcl, played: 7, won: 4, drawn: 1, lost: 2, goalsFor: 11, goalsAgainst: 7, goalDifference: 4, points: 13, form: ['L', 'W', 'W', 'D', 'W'] },
  { position: 4, team: 'FC Cienfuegos', shortName: 'CFG', badge: CUBAN_CRESTS.cfg, played: 7, won: 3, drawn: 2, lost: 2, goalsFor: 9, goalsAgainst: 8, goalDifference: 1, points: 11, form: ['W', 'D', 'L', 'W', 'L'] },
  { position: 5, team: 'FC Camagüey', shortName: 'CMG', badge: CUBAN_CRESTS.cmg, played: 7, won: 3, drawn: 1, lost: 3, goalsFor: 8, goalsAgainst: 8, goalDifference: 0, points: 10, form: ['D', 'W', 'L', 'W', 'L'] },
  { position: 6, team: 'FC Artemisa', shortName: 'ART', badge: CUBAN_CRESTS.art, played: 7, won: 2, drawn: 2, lost: 3, goalsFor: 7, goalsAgainst: 9, goalDifference: -2, points: 8, form: ['L', 'D', 'W', 'L', 'D'] },
  { position: 7, team: 'FC Guantánamo', shortName: 'GTM', badge: CUBAN_CRESTS.gtm, played: 7, won: 2, drawn: 0, lost: 5, goalsFor: 6, goalsAgainst: 13, goalDifference: -7, points: 6, form: ['L', 'L', 'W', 'L', 'L'] },
  { position: 8, team: 'FC Pinar del Río', shortName: 'PRI', badge: CUBAN_CRESTS.pri, played: 7, won: 1, drawn: 1, lost: 5, goalsFor: 5, goalsAgainst: 16, goalDifference: -11, points: 4, form: ['L', 'L', 'L', 'D', 'L'] }
];

export const LALIGA_STANDINGS: StandingRow[] = [
  { position: 1, team: 'Real Madrid', shortName: 'RMA', badge: INTERNATIONAL_CRESTS.rma, played: 28, won: 21, drawn: 5, lost: 2, goalsFor: 65, goalsAgainst: 22, goalDifference: 43, points: 68, form: ['W', 'W', 'W', 'D', 'W'] },
  { position: 2, team: 'FC Barcelona', shortName: 'FCB', badge: INTERNATIONAL_CRESTS.fcb, played: 28, won: 20, drawn: 4, lost: 4, goalsFor: 68, goalsAgainst: 28, goalDifference: 40, points: 64, form: ['W', 'W', 'L', 'W', 'W'] },
  { position: 3, team: 'Atlético de Madrid', shortName: 'ATM', badge: INTERNATIONAL_CRESTS.atm, played: 28, won: 17, drawn: 6, lost: 5, goalsFor: 49, goalsAgainst: 25, goalDifference: 24, points: 57, form: ['D', 'W', 'W', 'W', 'D'] },
  { position: 4, team: 'Athletic Club', shortName: 'ATH', badge: INTERNATIONAL_CRESTS.ath, played: 28, won: 15, drawn: 7, lost: 6, goalsFor: 44, goalsAgainst: 26, goalDifference: 18, points: 52, form: ['W', 'D', 'W', 'L', 'W'] },
  { position: 5, team: 'Villarreal CF', shortName: 'VIL', badge: INTERNATIONAL_CRESTS.vil, played: 28, won: 14, drawn: 6, lost: 8, goalsFor: 48, goalsAgainst: 37, goalDifference: 11, points: 48, form: ['W', 'W', 'D', 'L', 'W'] }
];

export const PREMIER_STANDINGS: StandingRow[] = [
  { position: 1, team: 'Liverpool', shortName: 'LIV', badge: INTERNATIONAL_CRESTS.liv, played: 28, won: 20, drawn: 6, lost: 2, goalsFor: 64, goalsAgainst: 23, goalDifference: 41, points: 66, form: ['W', 'W', 'D', 'W', 'W'] },
  { position: 2, team: 'Manchester City', shortName: 'MCI', badge: INTERNATIONAL_CRESTS.mci, played: 28, won: 19, drawn: 6, lost: 3, goalsFor: 63, goalsAgainst: 28, goalDifference: 35, points: 63, form: ['W', 'D', 'W', 'W', 'W'] },
  { position: 3, team: 'Arsenal', shortName: 'ARS', badge: INTERNATIONAL_CRESTS.ars, played: 28, won: 18, drawn: 7, lost: 3, goalsFor: 59, goalsAgainst: 22, goalDifference: 37, points: 61, form: ['D', 'W', 'W', 'W', 'D'] },
  { position: 4, team: 'Chelsea', shortName: 'CHE', badge: INTERNATIONAL_CRESTS.che, played: 28, won: 15, drawn: 6, lost: 7, goalsFor: 52, goalsAgainst: 34, goalDifference: 18, points: 51, form: ['W', 'L', 'W', 'W', 'D'] },
  { position: 5, team: 'Aston Villa', shortName: 'AVL', badge: INTERNATIONAL_CRESTS.avl, played: 28, won: 14, drawn: 6, lost: 8, goalsFor: 47, goalsAgainst: 39, goalDifference: 8, points: 48, form: ['L', 'W', 'D', 'W', 'L'] }
];

export const SERIEA_STANDINGS: StandingRow[] = [
  { position: 1, team: 'Inter de Milán', shortName: 'INT', badge: INTERNATIONAL_CRESTS.int, played: 27, won: 19, drawn: 5, lost: 3, goalsFor: 59, goalsAgainst: 21, goalDifference: 38, points: 62, form: ['W', 'W', 'W', 'W', 'D'] },
  { position: 2, team: 'Napoli', shortName: 'NAP', badge: INTERNATIONAL_CRESTS.nap, played: 27, won: 18, drawn: 6, lost: 3, goalsFor: 48, goalsAgainst: 19, goalDifference: 29, points: 60, form: ['W', 'D', 'W', 'W', 'W'] },
  { position: 3, team: 'Atalanta', shortName: 'ATA', badge: INTERNATIONAL_CRESTS.ata, played: 27, won: 17, drawn: 4, lost: 6, goalsFor: 58, goalsAgainst: 27, goalDifference: 31, points: 55, form: ['W', 'W', 'L', 'W', 'W'] },
  { position: 4, team: 'Juventus', shortName: 'JUV', badge: INTERNATIONAL_CRESTS.juv, played: 27, won: 13, drawn: 13, lost: 1, goalsFor: 42, goalsAgainst: 18, goalDifference: 24, points: 52, form: ['D', 'D', 'W', 'D', 'W'] }
];

export const LIGUE1_STANDINGS: StandingRow[] = [
  { position: 1, team: 'Paris Saint-Germain', shortName: 'PSG', badge: INTERNATIONAL_CRESTS.psg, played: 26, won: 19, drawn: 6, lost: 1, goalsFor: 62, goalsAgainst: 20, goalDifference: 42, points: 63, form: ['W', 'W', 'W', 'D', 'W'] },
  { position: 2, team: 'AS Monaco', shortName: 'ASM', badge: INTERNATIONAL_CRESTS.asm, played: 26, won: 15, drawn: 5, lost: 6, goalsFor: 46, goalsAgainst: 27, goalDifference: 19, points: 50, form: ['W', 'D', 'W', 'L', 'W'] },
  { position: 3, team: 'Olympique de Marseille', shortName: 'OM', badge: INTERNATIONAL_CRESTS.om, played: 26, won: 14, drawn: 5, lost: 7, goalsFor: 49, goalsAgainst: 32, goalDifference: 17, points: 47, form: ['L', 'W', 'W', 'L', 'W'] },
  { position: 4, team: 'Lille OSC', shortName: 'LOSC', badge: INTERNATIONAL_CRESTS.lille, played: 26, won: 13, drawn: 7, lost: 6, goalsFor: 38, goalsAgainst: 24, goalDifference: 14, points: 46, form: ['D', 'W', 'D', 'W', 'D'] }
];

export const BUNDESLIGA_STANDINGS: StandingRow[] = [
  { position: 1, team: 'Bayern Múnich', shortName: 'BAY', badge: INTERNATIONAL_CRESTS.bay, played: 25, won: 18, drawn: 4, lost: 3, goalsFor: 68, goalsAgainst: 24, goalDifference: 44, points: 58, form: ['W', 'W', 'W', 'D', 'W'] },
  { position: 2, team: 'Bayer Leverkusen', shortName: 'B04', badge: INTERNATIONAL_CRESTS.lev, played: 25, won: 16, drawn: 6, lost: 3, goalsFor: 56, goalsAgainst: 29, goalDifference: 27, points: 54, form: ['W', 'D', 'W', 'W', 'D'] },
  { position: 3, team: 'Eintracht Frankfurt', shortName: 'SGE', badge: INTERNATIONAL_CRESTS.sge, played: 25, won: 13, drawn: 6, lost: 6, goalsFor: 48, goalsAgainst: 33, goalDifference: 15, points: 45, form: ['L', 'W', 'W', 'D', 'W'] },
  { position: 4, team: 'RB Leipzig', shortName: 'RBL', badge: INTERNATIONAL_CRESTS.rbl, played: 25, won: 12, drawn: 7, lost: 6, goalsFor: 40, goalsAgainst: 28, goalDifference: 12, points: 43, form: ['D', 'L', 'W', 'W', 'D'] }
];

export const MLS_STANDINGS: StandingRow[] = [
  { position: 1, team: 'Inter Miami CF', shortName: 'MIA', badge: INTERNATIONAL_CRESTS.mia, played: 6, won: 4, drawn: 1, lost: 1, goalsFor: 15, goalsAgainst: 7, goalDifference: 8, points: 13, form: ['W', 'W', 'D', 'W', 'L'] },
  { position: 2, team: 'Columbus Crew', shortName: 'CLB', badge: INTERNATIONAL_CRESTS.clb, played: 6, won: 3, drawn: 2, lost: 1, goalsFor: 10, goalsAgainst: 5, goalDifference: 5, points: 11, form: ['W', 'D', 'W', 'L', 'W'] },
  { position: 3, team: 'LA Galaxy', shortName: 'LAG', badge: INTERNATIONAL_CRESTS.lag, played: 6, won: 3, drawn: 1, lost: 2, goalsFor: 12, goalsAgainst: 9, goalDifference: 3, points: 10, form: ['L', 'W', 'W', 'D', 'W'] },
  { position: 4, team: 'LAFC', shortName: 'LAFC', badge: INTERNATIONAL_CRESTS.lafc, played: 6, won: 3, drawn: 1, lost: 2, goalsFor: 9, goalsAgainst: 8, goalDifference: 1, points: 10, form: ['W', 'L', 'W', 'D', 'L'] }
];

export const CUBAN_LEGIONARIOS: LegionarioPlayer[] = [
  {
    id: 'marcel-hernandez',
    name: 'Marcel Hernández',
    currentClub: 'CS Herediano',
    country: 'Costa Rica',
    league: 'Primera División de Costa Rica',
    position: 'Delantero Centro',
    age: 35,
    hometown: 'La Habana',
    photoUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500&auto=format&fit=crop&q=60',
    caps: 28,
    goals: 16,
    bio: 'Máximo goleador extranjero en la historia del fútbol costarricense (más de 130 goles). Ídolo en Cartaginés y referente absoluto del ataque cubano.'
  },
  {
    id: 'onel-hernandez',
    name: 'Onel Hernández',
    currentClub: 'Norwich City FC',
    country: 'Inglaterra',
    league: 'EFL Championship',
    position: 'Extremo Izquierdo',
    age: 32,
    hometown: 'Morón, Ciego de Ávila',
    photoUrl: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=500&auto=format&fit=crop&q=60',
    caps: 18,
    goals: 3,
    bio: 'Primer y único futbolista cubano en la historia en jugar y marcar en la Premier League inglesa. Figura emblemática del Norwich City.'
  },
  {
    id: 'luis-paradela',
    name: 'Luis Paradela',
    currentClub: 'Universitatea Craiova',
    country: 'Rumania (Cedido por Saprissa)',
    league: 'Superliga de Rumania',
    position: 'Extremo / Mediapunta',
    age: 28,
    hometown: 'Calimete, Matanzas',
    photoUrl: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500&auto=format&fit=crop&q=60',
    caps: 36,
    goals: 10,
    bio: 'Bicampeón de Costa Rica con el Deportivo Saprissa y primer cubano en dar el salto al fútbol de primera división en Europa del Este.'
  },
  {
    id: 'karel-espino',
    name: 'Karel Espino',
    currentClub: 'Comunicaciones FC',
    country: 'Guatemala',
    league: 'Liga Nacional de Guatemala',
    position: 'Pivote Defensivo',
    age: 23,
    hometown: 'San Cristóbal, Artemisa',
    photoUrl: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=500&auto=format&fit=crop&q=60',
    caps: 25,
    goals: 2,
    bio: 'Campeón de la Liga Concacaf con Comunicaciones. Baluarte en la recuperación del mediocampo cubano.'
  }
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Santiago de Cuba afianza el liderato del Torneo Clausura con victoria en el Clásico Nacional',
    subtitle: 'Los Diablos Rojos vencieron 2-1 a La Habana en el Antonio Maceo con golazo de Christian Flores.',
    category: 'cuba',
    date: 'Hace 2 horas',
    readTime: '4 min de lectura',
    author: 'Redacción FutCuba (Santiago)',
    imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&auto=format&fit=crop&q=60',
    tags: ['Campeonato Nacional', 'Santiago de Cuba', 'La Habana', 'Clásico'],
    featured: true,
    contentMarkdown: `
# Santiago de Cuba se adueña del Antonio Maceo

En una tarde vibrante con gradas repletas en el Estadio Antonio Maceo, los **Diablos Rojos de Santiago de Cuba** consiguieron una victoria trascendental por **2-1** frente a su archirrival histórico, **FC La Habana**, en la octava jornada del Torneo Clausura.

### El Desarrollo del Partido
- **Minuto 18**: Jorge Villalón inauguró el marcador de cabeza.
- **Minuto 52**: Roberney Caballero igualó para La Habana.
- **Minuto 71**: Christian Flores selló la victoria con un tiro libre magistral desde 24 metros.

Con este resultado, Santiago suma **16 puntos** en la cima de la tabla general, sacando 2 puntos de ventaja a los leones capitalinos.
    `
  },
  {
    id: 'news-2',
    title: 'Luis Paradela brilla en la Superliga de Rumania con asistencia de gol',
    subtitle: 'El matancero fue elegido en el once ideal de la jornada con el Universitatea Craiova.',
    category: 'legionarios',
    date: 'Hace 5 horas',
    readTime: '3 min de lectura',
    author: 'Enlace Legionarios',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&auto=format&fit=crop&q=60',
    tags: ['Luis Paradela', 'Rumania', 'Legionarios'],
    contentMarkdown: `
El extremo cubano **Luis Javier Paradela** continúa en un momento dulce en el fútbol europeo. El nativo de Calimete asistió en el minuto 43 para el triunfo de su club en la Superliga rumana.
    `
  }
];

export const DEFAULT_ADMIN_SETTINGS = {
  transfermovilCard: '9225 1400 8734 5612',
  transfermovilName: 'ADMINISTRACIÓN FUTCUBA (BANDEC/METRO)',
  transfermovilBank: 'BANDEC / Banco Metropolitano',
  transfermovilPhone: '+53 53456789',
  usdtAddress: 'TX7Knm8wQvYg9bM2Lq1Pp9z4R8u5sTaNxE',
  usdtNetwork: 'TRON (TRC20)',
  minBetCup: 50,
  minBetUsdt: 1,
  maxBetCup: 50000,
  maxBetUsdt: 500,
  minDepositCup: 100,
  minDepositUsdt: 5,
  bettingEnabled: true
};
