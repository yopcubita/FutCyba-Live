import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { 
  X, 
  Volume2, 
  VolumeX, 
  MessageSquare, 
  MapPin, 
  Send, 
  Shield, 
  TrendingUp, 
  Flame, 
  Clock, 
  Sparkles,
  Award,
  Radio,
  CheckCircle
} from 'lucide-react';
import { Match, MatchComment, MatchEvent } from '../types';
import { audioNarrator } from '../services/audioNarration';
import { TeamBadge } from './TeamBadge';
import { 
  subscribeMatchComments, 
  sendMatchComment, 
  savePrediction, 
  getUserPrediction 
} from '../services/firestoreService';

interface MatchDetailModalProps {
  match: Match;
  user: User | null;
  onClose: () => void;
  onOpenAuth: () => void;
}

export function MatchDetailModal({ match, user, onClose, onOpenAuth }: MatchDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'timeline' | 'lineups' | 'stats' | 'chat' | 'prediction'>('timeline');
  const [comments, setComments] = useState<MatchComment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [selectedTeamSupport, setSelectedTeamSupport] = useState<string>(match.homeTeam.name);
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [userPrediction, setUserPrediction] = useState<'home' | 'draw' | 'away' | null>(null);
  const [isNarrating, setIsNarrating] = useState(false);
  const [currentNarratingEvent, setCurrentNarratingEvent] = useState<string | null>(null);

  // Subscribe to real-time comments from Firestore
  useEffect(() => {
    const unsub = subscribeMatchComments(match.id, (list) => {
      setComments(list);
    });

    // Check user prediction
    if (user) {
      getUserPrediction(match.id).then(pred => {
        setUserPrediction(pred);
      });
    }

    return () => unsub();
  }, [match.id, user]);

  const handleSendComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    if (!user) {
      onOpenAuth();
      return;
    }

    setIsSubmittingComment(true);
    try {
      await sendMatchComment(match.id, newComment, selectedTeamSupport);
      setNewComment('');
    } catch (err) {
      console.error('Error sending comment:', err);
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const handleMakePrediction = async (choice: 'home' | 'draw' | 'away') => {
    if (!user) {
      onOpenAuth();
      return;
    }

    try {
      await savePrediction(match.id, choice);
      setUserPrediction(choice);
    } catch (e) {
      console.error('Error saving prediction:', e);
    }
  };

  // Full match voice narration loop
  const handleToggleAudioBroadcast = () => {
    if (isNarrating) {
      audioNarrator.stop();
      setIsNarrating(false);
      setCurrentNarratingEvent(null);
    } else {
      setIsNarrating(true);
      audioNarrator.playWhistleSound();

      let fullBroadcast = `Bienvenidos a la transmisión oficial de FutCuba Live. `;
      fullBroadcast += `Nos encontramos en el ${match.venue} en ${match.city}. `;
      fullBroadcast += `Se enfrentan ${match.homeTeam.name} contra ${match.awayTeam.name}. `;
      fullBroadcast += `Marcador actual: ${match.homeTeam.name} ${match.homeTeam.score}, ${match.awayTeam.name} ${match.awayTeam.score}. `;
      
      if (match.events.length > 0) {
        fullBroadcast += `Repasemos las acciones más destacadas del encuentro: `;
        match.events.forEach(ev => {
          if (ev.audioText) {
            fullBroadcast += `${ev.audioText} `;
          } else {
            fullBroadcast += `Minuto ${ev.minute}: ${ev.description} `;
          }
        });
      }

      if (match.narratorNotes) {
        fullBroadcast += `Apunte de nuestros comentaristas: ${match.narratorNotes} `;
      }

      fullBroadcast += `Sigue la pasión del fútbol cubano en FutCuba Live.`;

      audioNarrator.speak(fullBroadcast, () => {
        setIsNarrating(false);
      });
    }
  };

  const handleNarrateSingleEvent = (ev: MatchEvent) => {
    audioNarrator.playWhistleSound();
    setCurrentNarratingEvent(ev.id);
    const text = ev.audioText || `Minuto ${ev.minute}: ${ev.description}`;
    audioNarrator.speak(text, () => {
      setCurrentNarratingEvent(null);
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Top Header with Match Score */}
        <div className="bg-slate-900 text-white p-5 relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-4">
            <TeamBadge badge={match.leagueBadge} name={match.leagueName} size="xs" />
            <span>{match.leagueName}</span>
            <span>•</span>
            <span>{match.round}</span>
          </div>

          <div className="grid grid-cols-12 items-center gap-4 py-2">
            {/* Home Team */}
            <div className="col-span-5 flex flex-col items-center sm:flex-row sm:items-center gap-2 sm:gap-3 text-center sm:text-left">
              <div className="w-14 h-14 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center shadow-lg overflow-hidden p-1.5 shrink-0">
                <TeamBadge badge={match.homeTeam.badge} name={match.homeTeam.name} size="lg" />
              </div>
              <div>
                <h3 className="font-extrabold text-base sm:text-lg text-white leading-tight">{match.homeTeam.name}</h3>
                {match.homeTeam.city && <p className="text-xs text-slate-400">{match.homeTeam.city}</p>}
              </div>
            </div>

            {/* Score in Center */}
            <div className="col-span-2 flex flex-col items-center justify-center text-center">
              <div className="flex items-center gap-2">
                <span className="text-3xl sm:text-4xl font-black text-white font-mono">{match.homeTeam.score}</span>
                <span className="text-slate-500 font-light text-xl">-</span>
                <span className="text-3xl sm:text-4xl font-black text-white font-mono">{match.awayTeam.score}</span>
              </div>
              {match.status === 'live' && (
                <span className="px-2.5 py-0.5 mt-1 bg-red-600/90 text-white font-bold text-[10px] rounded-full uppercase tracking-wider animate-pulse">
                  {match.currentMinute}' EN VIVO
                </span>
              )}
              {match.status === 'finished' && (
                <span className="px-2 py-0.5 mt-1 bg-slate-800 text-slate-300 font-semibold text-[10px] rounded">
                  FINALIZADO
                </span>
              )}
              {match.status === 'upcoming' && (
                <span className="text-xs font-semibold text-amber-400 mt-1">
                  {match.time}
                </span>
              )}
            </div>

            {/* Away Team */}
            <div className="col-span-5 flex flex-col-reverse items-center sm:flex-row sm:items-center sm:justify-end gap-2 sm:gap-3 text-center sm:text-right">
              <div>
                <h3 className="font-extrabold text-base sm:text-lg text-white leading-tight">{match.awayTeam.name}</h3>
                {match.awayTeam.city && <p className="text-xs text-slate-400">{match.awayTeam.city}</p>}
              </div>
              <div className="w-14 h-14 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center shadow-lg overflow-hidden p-1.5 shrink-0">
                <TeamBadge badge={match.awayTeam.badge} name={match.awayTeam.name} size="lg" />
              </div>
            </div>
          </div>

          {/* Venue & Quick Audio Narrator Bar */}
          <div className="mt-4 pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
              <span>{match.venue} ({match.city})</span>
            </div>

            <button
              onClick={handleToggleAudioBroadcast}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold transition-all ${
                isNarrating 
                  ? 'bg-red-600 text-white animate-pulse' 
                  : 'bg-blue-600 hover:bg-blue-500 text-white'
              }`}
            >
              {isNarrating ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{isNarrating ? 'Detener Locución' : 'Escuchar Locución de Audio'}</span>
            </button>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="bg-slate-100 px-4 pt-2 border-b border-slate-200 flex items-center gap-1 overflow-x-auto shrink-0 scrollbar-none">
          <button
            onClick={() => setActiveTab('timeline')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'timeline'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            ⏱️ Minuto a Minuto ({match.events.length})
          </button>

          <button
            onClick={() => setActiveTab('chat')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'chat'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Grada Virtual</span>
            {comments.length > 0 && (
              <span className="px-1.5 py-0.2 bg-blue-100 text-blue-700 rounded-full text-[10px] font-bold">
                {comments.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('stats')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'stats'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            📊 Estadísticas
          </button>

          <button
            onClick={() => setActiveTab('lineups')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'lineups'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            📋 Alineaciones
          </button>

          <button
            onClick={() => setActiveTab('prediction')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'prediction'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Award className="w-4 h-4 text-amber-500" />
            <span>Pronóstico</span>
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 bg-slate-50/50">

          {/* TAB 1: TIMELINE */}
          {activeTab === 'timeline' && (
            <div className="space-y-4">
              {match.narratorNotes && (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-bold">Crónica en vivo desde el estadio:</strong>
                    <p>{match.narratorNotes}</p>
                  </div>
                </div>
              )}

              {match.events.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <Clock className="w-10 h-10 mx-auto mb-2 opacity-50" />
                  <p className="font-semibold">El partido aún no tiene incidencias registradas.</p>
                </div>
              ) : (
                <div className="relative pl-6 border-l-2 border-slate-200 space-y-6">
                  {match.events.map((ev) => (
                    <div key={ev.id} className="relative group">
                      {/* Timeline dot icon */}
                      <div className={`absolute -left-[31px] top-0 w-8 h-8 rounded-full flex items-center justify-center text-sm shadow-sm ${
                        ev.type === 'goal' 
                          ? 'bg-emerald-500 text-white' 
                          : ev.type === 'yellow_card' 
                          ? 'bg-amber-400 text-slate-900' 
                          : ev.type === 'red_card' 
                          ? 'bg-red-500 text-white' 
                          : 'bg-blue-500 text-white'
                      }`}>
                        {ev.type === 'goal' && '⚽'}
                        {ev.type === 'yellow_card' && '🟨'}
                        {ev.type === 'red_card' && '🟥'}
                        {ev.type === 'sub' && '🔄'}
                        {ev.type === 'highlight' && '⚡'}
                      </div>

                      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:border-slate-300 transition-colors">
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-xs px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md">
                              {ev.minute}'
                            </span>
                            <span className="font-bold text-slate-900 text-sm">{ev.player}</span>
                            <span className="text-xs text-slate-400">
                              ({ev.team === 'home' ? match.homeTeam.name : match.awayTeam.name})
                            </span>
                          </div>

                          <button
                            onClick={() => handleNarrateSingleEvent(ev)}
                            className="p-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                            title="Escuchar locución de este evento"
                          >
                            <Volume2 className={`w-3.5 h-3.5 ${currentNarratingEvent === ev.id ? 'animate-bounce text-blue-800' : ''}`} />
                          </button>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{ev.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: GRADA VIRTUAL (FIRESTORE REAL-TIME CHAT) */}
          {activeTab === 'chat' && (
            <div className="flex flex-col h-[400px]">
              <div className="bg-blue-50/80 p-3 rounded-xl border border-blue-200 text-blue-800 text-xs flex items-center justify-between mb-3 shrink-0">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-blue-600" />
                  <span><strong>Grada Virtual en Vivo:</strong> Debate con aficionados en Cuba y el mundo.</span>
                </div>
                <span className="text-[11px] text-blue-600 font-semibold">{comments.length} mensajes</span>
              </div>

              {/* Comments stream */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-1 mb-3 scrollbar-thin">
                {comments.length === 0 ? (
                  <div className="text-center py-12 text-slate-400">
                    <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm font-semibold">Aún no hay comentarios.</p>
                    <p className="text-xs">¡Sé el primero en alentar a tu equipo en la grada virtual!</p>
                  </div>
                ) : (
                  comments.map((c) => (
                    <div key={c.id} className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-3">
                      {c.userPhoto ? (
                        <img 
                          src={c.userPhoto} 
                          alt={c.userName} 
                          className="w-8 h-8 rounded-full border border-slate-200 shrink-0" 
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-xs shrink-0">
                          {c.userName?.[0] || 'A'}
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs text-slate-900 truncate">{c.userName}</span>
                            {c.teamSupport && (
                              <span className="px-1.5 py-0.2 bg-slate-100 text-slate-600 text-[10px] font-semibold rounded">
                                {c.teamSupport}
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-slate-400 shrink-0">{c.createdAt}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 break-words">{c.text}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Chat Input Form */}
              <form onSubmit={handleSendComment} className="pt-2 border-t border-slate-200 shrink-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[11px] text-slate-500 font-semibold">Apoyo a:</span>
                  <button
                    type="button"
                    onClick={() => setSelectedTeamSupport(match.homeTeam.name)}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold border transition-colors ${
                      selectedTeamSupport === match.homeTeam.name 
                        ? 'bg-blue-600 text-white border-blue-600' 
                        : 'bg-white text-slate-600 border-slate-300'
                    }`}
                  >
                    {match.homeTeam.shortName}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedTeamSupport(match.awayTeam.name)}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold border transition-colors ${
                      selectedTeamSupport === match.awayTeam.name 
                        ? 'bg-blue-600 text-white border-blue-600' 
                        : 'bg-white text-slate-600 border-slate-300'
                    }`}
                  >
                    {match.awayTeam.shortName}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder={user ? "Escribe tu comentario en la grada..." : "Inicia sesión para comentar"}
                    className="flex-1 px-4 py-2.5 bg-white rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                  />
                  <button
                    type="submit"
                    disabled={isSubmittingComment || !newComment.trim()}
                    className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl text-sm font-bold flex items-center gap-1.5 shadow-md transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>Enviar</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 3: STATS */}
          {activeTab === 'stats' && (
            <div className="space-y-5 bg-white p-6 rounded-2xl border border-slate-200">
              <h4 className="font-bold text-slate-900 text-sm mb-4">Estadísticas Comparativas</h4>

              {/* Possession */}
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                  <span>{match.stats.possession[0]}%</span>
                  <span>Posesión del Balón</span>
                  <span>{match.stats.possession[1]}%</span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden flex">
                  <div className="bg-blue-600 h-full" style={{ width: `${match.stats.possession[0]}%` }} />
                  <div className="bg-amber-500 h-full" style={{ width: `${match.stats.possession[1]}%` }} />
                </div>
              </div>

              {/* Shots */}
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                  <span>{match.stats.shots[0]}</span>
                  <span>Tiros Totales</span>
                  <span>{match.stats.shots[1]}</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden flex">
                  <div className="bg-blue-600 h-full" style={{ width: `${(match.stats.shots[0] / ((match.stats.shots[0] + match.stats.shots[1]) || 1)) * 100}%` }} />
                  <div className="bg-amber-500 h-full" style={{ width: `${(match.stats.shots[1] / ((match.stats.shots[0] + match.stats.shots[1]) || 1)) * 100}%` }} />
                </div>
              </div>

              {/* Shots on Target */}
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                  <span>{match.stats.shotsOnTarget[0]}</span>
                  <span>Tiros a Puerta</span>
                  <span>{match.stats.shotsOnTarget[1]}</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden flex">
                  <div className="bg-blue-600 h-full" style={{ width: `${(match.stats.shotsOnTarget[0] / ((match.stats.shotsOnTarget[0] + match.stats.shotsOnTarget[1]) || 1)) * 100}%` }} />
                  <div className="bg-amber-500 h-full" style={{ width: `${(match.stats.shotsOnTarget[1] / ((match.stats.shotsOnTarget[0] + match.stats.shotsOnTarget[1]) || 1)) * 100}%` }} />
                </div>
              </div>

              {/* Corners & Fouls */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-center">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="block text-xs text-slate-400 font-semibold mb-1">Tiros de Esquina</span>
                  <span className="font-mono font-bold text-slate-800 text-base">{match.stats.corners[0]} - {match.stats.corners[1]}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="block text-xs text-slate-400 font-semibold mb-1">Faltas Cometidas</span>
                  <span className="font-mono font-bold text-slate-800 text-base">{match.stats.fouls[0]} - {match.stats.fouls[1]}</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: LINEUPS */}
          {activeTab === 'lineups' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Home Lineup */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200">
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
                  <TeamBadge badge={match.homeTeam.badge} name={match.homeTeam.name} size="sm" />
                  <h4 className="font-bold text-slate-900">{match.homeTeam.name}</h4>
                </div>

                {match.homeLineup.length > 0 ? (
                  <div className="space-y-2">
                    {match.homeLineup.map((p) => (
                      <div key={p.id} className="flex items-center justify-between text-xs py-1.5 border-b border-slate-50">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded bg-slate-100 text-slate-700 font-mono font-bold flex items-center justify-center text-[10px]">
                            {p.number}
                          </span>
                          <span className="font-semibold text-slate-800">{p.name}</span>
                          {p.isCaptain && <span className="px-1 bg-amber-100 text-amber-700 text-[9px] font-bold rounded">C</span>}
                        </div>
                        <span className="px-1.5 py-0.5 bg-slate-100 text-slate-500 font-mono text-[10px] rounded">
                          {p.position}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 py-4 text-center">Alineación no confirmada aún.</p>
                )}
              </div>

              {/* Away Lineup */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200">
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
                  <TeamBadge badge={match.awayTeam.badge} name={match.awayTeam.name} size="sm" />
                  <h4 className="font-bold text-slate-900">{match.awayTeam.name}</h4>
                </div>

                {match.awayLineup.length > 0 ? (
                  <div className="space-y-2">
                    {match.awayLineup.map((p) => (
                      <div key={p.id} className="flex items-center justify-between text-xs py-1.5 border-b border-slate-50">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded bg-slate-100 text-slate-700 font-mono font-bold flex items-center justify-center text-[10px]">
                            {p.number}
                          </span>
                          <span className="font-semibold text-slate-800">{p.name}</span>
                          {p.isCaptain && <span className="px-1 bg-amber-100 text-amber-700 text-[9px] font-bold rounded">C</span>}
                        </div>
                        <span className="px-1.5 py-0.5 bg-slate-100 text-slate-500 font-mono text-[10px] rounded">
                          {p.position}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 py-4 text-center">Alineación no confirmada aún.</p>
                )}
              </div>
            </div>
          )}

          {/* TAB 5: PREDICTIONS */}
          {activeTab === 'prediction' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center">
              <Award className="w-12 h-12 text-amber-500 mx-auto mb-3" />
              <h4 className="font-black text-slate-900 text-lg mb-1">Quiniela & Pronósticos FutCuba</h4>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mb-6">
                Vota por el ganador de este encuentro. Tus pronósticos se guardan en tu perfil de Firestore.
              </p>

              {userPrediction && (
                <div className="mb-6 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>Has votado por: <strong>{userPrediction === 'home' ? match.homeTeam.name : userPrediction === 'draw' ? 'Empate' : match.awayTeam.name}</strong></span>
                </div>
              )}

              <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto">
                <button
                  onClick={() => handleMakePrediction('home')}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col items-center justify-center ${
                    userPrediction === 'home'
                      ? 'border-blue-600 bg-blue-50 text-blue-900 font-bold shadow-md'
                      : 'border-slate-200 hover:border-blue-300 bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="mb-1.5">
                    <TeamBadge badge={match.homeTeam.badge} name={match.homeTeam.name} size="md" />
                  </div>
                  <span className="text-xs font-bold block truncate max-w-full">{match.homeTeam.shortName}</span>
                  <span className="text-[11px] text-slate-400 font-medium">Gana Local</span>
                </button>

                <button
                  onClick={() => handleMakePrediction('draw')}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col items-center justify-center ${
                    userPrediction === 'draw'
                      ? 'border-blue-600 bg-blue-50 text-blue-900 font-bold shadow-md'
                      : 'border-slate-200 hover:border-blue-300 bg-slate-50 text-slate-700'
                  }`}
                >
                  <span className="text-2xl block mb-1.5">🤝</span>
                  <span className="text-xs font-bold block">Empate</span>
                  <span className="text-[11px] text-slate-400 font-medium">Igualdad</span>
                </button>

                <button
                  onClick={() => handleMakePrediction('away')}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col items-center justify-center ${
                    userPrediction === 'away'
                      ? 'border-blue-600 bg-blue-50 text-blue-900 font-bold shadow-md'
                      : 'border-slate-200 hover:border-blue-300 bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="mb-1.5">
                    <TeamBadge badge={match.awayTeam.badge} name={match.awayTeam.name} size="md" />
                  </div>
                  <span className="text-xs font-bold block truncate max-w-full">{match.awayTeam.shortName}</span>
                  <span className="text-[11px] text-slate-400 font-medium">Gana Visita</span>
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
