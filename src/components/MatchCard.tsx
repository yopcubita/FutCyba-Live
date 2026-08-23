import { Volume2, MessageSquare, MapPin, Trophy, Radio, ArrowRight } from 'lucide-react';
import { Match } from '../types';
import { audioNarrator } from '../services/audioNarration';
import { TeamBadge } from './TeamBadge';

interface MatchCardProps {
  match: Match;
  onSelect: (match: Match) => void;
  onOpenComments: (match: Match) => void;
  isFavorite?: boolean;
}

export function MatchCard({ match, onSelect, onOpenComments, isFavorite }: MatchCardProps) {
  const isLive = match.status === 'live';
  const isUpcoming = match.status === 'upcoming';
  const isFinished = match.status === 'finished';

  const handleListenAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    audioNarrator.playWhistleSound();
    
    let text = `Partido en vivo por FutCuba. ${match.homeTeam.name} ${match.homeTeam.score}, ${match.awayTeam.name} ${match.awayTeam.score}. `;
    if (isLive) {
      text += `Minuto ${match.currentMinute} de juego en el ${match.venue}. `;
      const lastGoal = [...match.events].reverse().find(e => e.type === 'goal');
      if (lastGoal) {
        text += `Último gol de ${lastGoal.player} al minuto ${lastGoal.minute}.`;
      }
    } else if (isUpcoming) {
      text += `Próximo partido a disputarse a las ${match.time} en ${match.city}.`;
    } else {
      text += `Resultado final en el ${match.venue}.`;
    }

    audioNarrator.speak(text);
  };

  return (
    <div 
      onClick={() => onSelect(match)}
      className={`group bg-white rounded-2xl border transition-all duration-200 cursor-pointer overflow-hidden relative shadow-sm hover:shadow-md ${
        isLive 
          ? 'border-blue-500/60 ring-1 ring-blue-500/20' 
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      {/* Top Meta Bar */}
      <div className="bg-slate-50/80 px-4 py-2.5 border-b border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-2 font-medium">
          <TeamBadge badge={match.leagueBadge} name={match.leagueName} size="xs" />
          <span className="truncate max-w-[200px] sm:max-w-none text-slate-700 font-semibold">{match.leagueName}</span>
          <span className="text-slate-300">•</span>
          <span>{match.round}</span>
        </div>

        <div className="flex items-center gap-2">
          {isLive && (
            <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-50 text-red-600 font-bold border border-red-200 text-[11px] animate-pulse">
              <span className="w-2 h-2 rounded-full bg-red-600"></span>
              <span>{match.currentMinute}'</span>
            </div>
          )}
          {isUpcoming && (
            <span className="px-2 py-0.5 rounded-md bg-slate-100 font-medium text-slate-600">
              {match.date} • {match.time}
            </span>
          )}
          {isFinished && (
            <span className="px-2 py-0.5 rounded-md bg-slate-100 font-semibold text-slate-600">
              FINAL
            </span>
          )}
        </div>
      </div>

      {/* Main Scoreboard Body */}
      <div className="p-5">
        <div className="grid grid-cols-12 items-center gap-3">
          {/* Home Team */}
          <div className="col-span-5 flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shadow-sm shrink-0 group-hover:scale-105 transition-transform overflow-hidden p-1">
              <TeamBadge badge={match.homeTeam.badge} name={match.homeTeam.name} size="md" />
            </div>
            <div className="min-w-0">
              <h4 className="font-bold text-slate-900 text-sm sm:text-base truncate">{match.homeTeam.name}</h4>
              {match.homeTeam.city && (
                <p className="text-[11px] text-slate-400 truncate">{match.homeTeam.city}</p>
              )}
            </div>
          </div>

          {/* Score / VS Display */}
          <div className="col-span-2 text-center flex flex-col items-center justify-center">
            {isUpcoming ? (
              <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-lg">
                VS
              </span>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-2xl sm:text-3xl font-black text-slate-900 font-mono tracking-tight">
                  {match.homeTeam.score}
                </span>
                <span className="text-slate-300 font-light text-lg">-</span>
                <span className="text-2xl sm:text-3xl font-black text-slate-900 font-mono tracking-tight">
                  {match.awayTeam.score}
                </span>
              </div>
            )}
            {isLive && (
              <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest mt-0.5">
                EN VIVO
              </span>
            )}
          </div>

          {/* Away Team */}
          <div className="col-span-5 flex items-center justify-end gap-3 text-right">
            <div className="min-w-0">
              <h4 className="font-bold text-slate-900 text-sm sm:text-base truncate">{match.awayTeam.name}</h4>
              {match.awayTeam.city && (
                <p className="text-[11px] text-slate-400 truncate">{match.awayTeam.city}</p>
              )}
            </div>
            <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shadow-sm shrink-0 group-hover:scale-105 transition-transform overflow-hidden p-1">
              <TeamBadge badge={match.awayTeam.badge} name={match.awayTeam.name} size="md" />
            </div>
          </div>
        </div>

        {/* Key Event Summary Line (if any) */}
        {match.events.length > 0 && (
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-600 overflow-hidden">
            <span className="text-emerald-600 font-bold shrink-0">⚽ Goles:</span>
            <div className="truncate text-slate-600 font-medium">
              {match.events
                .filter(e => e.type === 'goal')
                .map((g, idx) => (
                  <span key={g.id}>
                    {idx > 0 && ', '}
                    {g.player} ({g.minute}')
                  </span>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Footer Actions */}
      <div className="bg-slate-50/50 px-4 py-2.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-1.5 text-slate-400 truncate max-w-[60%]">
          <MapPin className="w-3.5 h-3.5 shrink-0 text-slate-400" />
          <span className="truncate">{match.venue}</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Listen Audio Button */}
          <button
            onClick={handleListenAudio}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 font-semibold text-[11px] transition-colors"
            title="Escuchar locución del partido"
          >
            <Volume2 className="w-3.5 h-3.5 text-blue-600" />
            <span className="hidden sm:inline-block">Narración</span>
          </button>

          {/* Open Chat / Grada Virtual */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenComments(match);
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-200/70 hover:bg-slate-300 text-slate-700 font-semibold text-[11px] transition-colors"
            title="Abrir Grada Virtual y comentarios en vivo"
          >
            <MessageSquare className="w-3.5 h-3.5 text-slate-600" />
            <span>Grada</span>
          </button>

          {/* Details Arrow */}
          <span className="text-slate-400 group-hover:text-blue-600 transition-colors pl-1">
            <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </div>
  );
}
