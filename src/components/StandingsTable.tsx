import { useState } from 'react';
import { Trophy } from 'lucide-react';
import { 
  CUBAN_STANDINGS, 
  LALIGA_STANDINGS, 
  PREMIER_STANDINGS, 
  SERIEA_STANDINGS, 
  LIGUE1_STANDINGS, 
  BUNDESLIGA_STANDINGS, 
  MLS_STANDINGS 
} from '../data/mockFootballData';
import { TeamBadge } from './TeamBadge';
import { StandingRow } from '../types';

type LeagueTab = 'cuba' | 'laliga' | 'premier' | 'seriea' | 'ligue1' | 'bundesliga' | 'mls';

export function StandingsTable() {
  const [selectedLeague, setSelectedLeague] = useState<LeagueTab>('cuba');

  const leagueOptions: { id: LeagueTab; label: string; flag: string }[] = [
    { id: 'cuba', label: 'Cuba (Clausura)', flag: '🇨🇺' },
    { id: 'laliga', label: 'LaLiga EA Sports', flag: '🇪🇸' },
    { id: 'premier', label: 'Premier League', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
    { id: 'seriea', label: 'Serie A', flag: '🇮🇹' },
    { id: 'ligue1', label: 'Ligue 1', flag: '🇫🇷' },
    { id: 'bundesliga', label: 'Bundesliga', flag: '🇩🇪' },
    { id: 'mls', label: 'MLS', flag: '🇺🇸' },
  ];

  const getStandingsData = (): StandingRow[] => {
    switch (selectedLeague) {
      case 'cuba': return CUBAN_STANDINGS;
      case 'laliga': return LALIGA_STANDINGS;
      case 'premier': return PREMIER_STANDINGS;
      case 'seriea': return SERIEA_STANDINGS;
      case 'ligue1': return LIGUE1_STANDINGS;
      case 'bundesliga': return BUNDESLIGA_STANDINGS;
      case 'mls': return MLS_STANDINGS;
      default: return CUBAN_STANDINGS;
    }
  };

  const currentRows = getStandingsData();

  return (
    <div className="space-y-6">
      {/* Selector */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full scrollbar-none">
          {leagueOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setSelectedLeague(opt.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                selectedLeague === opt.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <span>{opt.flag}</span>
              <span>{opt.label}</span>
            </button>
          ))}
        </div>

        <span className="text-xs text-slate-400 font-medium">
          Actualizado al minuto
        </span>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-500 font-bold text-[11px] uppercase border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4 text-center w-12">#</th>
                <th className="py-3.5 px-4">Club</th>
                <th className="py-3.5 px-3 text-center">PJ</th>
                <th className="py-3.5 px-3 text-center">G</th>
                <th className="py-3.5 px-3 text-center">E</th>
                <th className="py-3.5 px-3 text-center">P</th>
                <th className="py-3.5 px-3 text-center hidden sm:table-cell">GF</th>
                <th className="py-3.5 px-3 text-center hidden sm:table-cell">GC</th>
                <th className="py-3.5 px-3 text-center font-bold">DIF</th>
                <th className="py-3.5 px-4 text-center font-black text-slate-900">PTS</th>
                <th className="py-3.5 px-4 text-center hidden md:table-cell">Forma</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {currentRows.map((row) => (
                <tr 
                  key={row.position} 
                  className={`hover:bg-slate-50/80 transition-colors ${
                    row.position <= 2 ? 'bg-blue-50/20' : ''
                  }`}
                >
                  <td className="py-3.5 px-4 text-center font-bold">
                    <span className={`w-6 h-6 rounded-full inline-flex items-center justify-center text-xs ${
                      row.position === 1 
                        ? 'bg-amber-100 text-amber-800 font-black' 
                        : row.position <= 4 
                        ? 'bg-blue-100 text-blue-800 font-bold' 
                        : 'text-slate-500'
                    }`}>
                      {row.position}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 font-bold text-slate-900 flex items-center gap-3">
                    <TeamBadge badge={row.badge} name={row.team} size="sm" />
                    <span className="truncate">{row.team}</span>
                  </td>

                  <td className="py-3.5 px-3 text-center font-mono">{row.played}</td>
                  <td className="py-3.5 px-3 text-center font-mono text-emerald-600">{row.won}</td>
                  <td className="py-3.5 px-3 text-center font-mono text-slate-500">{row.drawn}</td>
                  <td className="py-3.5 px-3 text-center font-mono text-red-500">{row.lost}</td>
                  <td className="py-3.5 px-3 text-center font-mono hidden sm:table-cell text-slate-500">{row.goalsFor}</td>
                  <td className="py-3.5 px-3 text-center font-mono hidden sm:table-cell text-slate-500">{row.goalsAgainst}</td>
                  <td className="py-3.5 px-3 text-center font-mono font-bold">
                    {row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}
                  </td>
                  <td className="py-3.5 px-4 text-center font-mono font-black text-slate-900 text-base">
                    {row.points}
                  </td>

                  <td className="py-3.5 px-4 text-center hidden md:table-cell">
                    <div className="flex items-center justify-center gap-1">
                      {row.form.map((f, i) => (
                        <span 
                          key={i} 
                          className={`w-5 h-5 rounded text-[10px] font-bold flex items-center justify-center text-white ${
                            f === 'W' ? 'bg-emerald-500' : f === 'D' ? 'bg-slate-400' : 'bg-red-500'
                          }`}
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-slate-50 p-4 border-t border-slate-100 text-xs text-slate-500 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
              Líder / Fase Final
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
              Puestos de Clasificación
            </span>
          </div>
          <span>PJ: Partidos Jugados | G: Ganados | E: Empatados | P: Perdidos | PTS: Puntos</span>
        </div>
      </div>
    </div>
  );
}
