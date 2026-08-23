import { useState, useEffect } from 'react';
import { Radio, Volume2, VolumeX, Play, Square, Sparkles, X, ChevronUp, ChevronDown } from 'lucide-react';
import { audioNarrator } from '../services/audioNarration';
import { Match } from '../types';

interface AudioRadioBarProps {
  isPlaying: boolean;
  onToggle: () => void;
  matches: Match[];
  onSelectMatch: (match: Match) => void;
}

export function AudioRadioBar({ isPlaying, onToggle, matches, onSelectMatch }: AudioRadioBarProps) {
  const [currentNarratingText, setCurrentNarratingText] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const liveMatches = matches.filter(m => m.status === 'live');

  useEffect(() => {
    const unsub = audioNarrator.subscribe((speaking, text) => {
      setIsSpeaking(speaking);
      if (text) setCurrentNarratingText(text);
    });
    return () => unsub();
  }, []);

  const handleQuickNarrateMatch = (m: Match) => {
    audioNarrator.playWhistleSound();
    const text = `Radio FutCuba en vivo: ${m.homeTeam.name} ${m.homeTeam.score}, ${m.awayTeam.name} ${m.awayTeam.score}. Minuto ${m.currentMinute} en el ${m.venue}. ${m.narratorNotes || ''}`;
    audioNarrator.speak(text);
  };

  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:right-6 sm:w-96 z-40">
      <div className={`rounded-2xl border backdrop-blur-md shadow-2xl transition-all overflow-hidden ${
        isPlaying 
          ? 'bg-slate-900/95 border-blue-500/60 text-white ring-1 ring-blue-500/30' 
          : 'bg-slate-900/90 border-slate-700 text-white'
      }`}>
        
        {/* Main Bar Top */}
        <div className="p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              isPlaying ? 'bg-red-600 animate-pulse text-white shadow-lg' : 'bg-slate-800 text-slate-400'
            }`}>
              <Radio className="w-5 h-5" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-bold text-xs sm:text-sm truncate">Radio FutCuba Live</span>
                {isPlaying && (
                  <span className="px-1.5 py-0.2 bg-red-600 text-white font-bold text-[9px] rounded uppercase animate-pulse">
                    EN EL AIRE
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 truncate">
                {isSpeaking ? '🎙️ Locución en vivo...' : isPlaying ? '🔊 Ambiente de estadio activo' : 'Narración por voz & ambiente'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors"
              title={isExpanded ? "Minimizar" : "Ver partidos"}
            >
              {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>

            <button
              onClick={onToggle}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-md ${
                isPlaying 
                  ? 'bg-red-600 hover:bg-red-500 text-white' 
                  : 'bg-blue-600 hover:bg-blue-500 text-white'
              }`}
            >
              {isPlaying ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{isPlaying ? 'Pausa' : 'Sintonizar'}</span>
            </button>
          </div>
        </div>

        {/* Live Audio Subtitle Transcript */}
        {currentNarratingText && isSpeaking && (
          <div className="px-3.5 pb-3 pt-1 border-t border-slate-800/80 bg-slate-950/60">
            <p className="text-xs text-amber-300 italic line-clamp-2 leading-relaxed">
              "{currentNarratingText}"
            </p>
          </div>
        )}

        {/* Expanded View: Quick Live Stations & Matches */}
        {isExpanded && (
          <div className="p-3 bg-slate-950 border-t border-slate-800 space-y-2 max-h-48 overflow-y-auto text-xs">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Partidos en vivo para narrar:
            </span>
            {liveMatches.length === 0 ? (
              <p className="text-slate-500 py-1">No hay partidos en juego en este instante.</p>
            ) : (
              liveMatches.map(m => (
                <div key={m.id} className="flex items-center justify-between bg-slate-900 p-2 rounded-xl border border-slate-800">
                  <div className="truncate mr-2">
                    <span className="font-semibold text-slate-200">{m.homeTeam.shortName} {m.homeTeam.score} - {m.awayTeam.score} {m.awayTeam.shortName}</span>
                    <span className="text-[10px] text-slate-400 block truncate">{m.leagueName} ({m.currentMinute}')</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => handleQuickNarrateMatch(m)}
                      className="px-2 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-[10px] font-bold"
                    >
                      Narrar
                    </button>
                    <button
                      onClick={() => onSelectMatch(m)}
                      className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-[10px]"
                    >
                      Ver
                    </button>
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
