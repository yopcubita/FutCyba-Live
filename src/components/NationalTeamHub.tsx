import { Shield, Trophy, Users, Calendar, Flag, Star, MapPin } from 'lucide-react';
import { CUBAN_LEGIONARIOS } from '../data/mockFootballData';
import { TeamBadge } from './TeamBadge';
import { TEAM_BADGES } from '../data/teamBadges';

export function NationalTeamHub() {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-red-700 via-blue-900 to-slate-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-red-500/20 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-bold mb-3 border border-white/20">
            <span>🇨🇺</span>
            <span>Los Leones del Caribe</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-2">
            Selección Nacional de Fútbol de Cuba
          </h2>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-6">
            Sigue el camino de la absoluta en la Concacaf Nations League, las Eliminatorias Mundialistas y la Copa Oro.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
            <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10">
              <span className="text-slate-300 block text-[11px]">Ranking FIFA</span>
              <span className="text-lg font-black text-white font-mono">#159</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10">
              <span className="text-slate-300 block text-[11px]">Confederación</span>
              <span className="text-lg font-black text-amber-400 font-mono">CONCACAF</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10">
              <span className="text-slate-300 block text-[11px]">Sede Oficial</span>
              <span className="text-xs font-black text-white truncate block">Antonio Maceo</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10">
              <span className="text-slate-300 block text-[11px]">Copa del Mundo</span>
              <span className="text-lg font-black text-emerald-400 font-mono">Cuartos (1938)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Historic Milestone & Next Match */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Next Match Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 bg-red-50 text-red-700 font-bold text-xs rounded-full border border-red-200">
                PRÓXIMO ENCUENTRO OFICIAL
              </span>
              <span className="text-xs text-slate-400 font-semibold">Concacaf Nations League</span>
            </div>

            <div className="flex items-center justify-around py-4 border-y border-slate-100 my-2">
              <div className="text-center flex flex-col items-center">
                <div className="mb-1">
                  <TeamBadge badge={TEAM_BADGES['cuba']} name="Cuba" size="lg" />
                </div>
                <span className="font-bold text-sm text-slate-900">Cuba</span>
              </div>

              <div className="text-center">
                <span className="text-xs font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
                  VS
                </span>
                <span className="text-xs text-slate-500 font-semibold block mt-1">18:00 (Hora Cuba)</span>
              </div>

              <div className="text-center flex flex-col items-center">
                <div className="mb-1">
                  <TeamBadge badge={TEAM_BADGES['honduras']} name="Honduras" size="lg" />
                </div>
                <span className="font-bold text-sm text-slate-900">Honduras</span>
              </div>
            </div>
          </div>

          <div className="pt-3 text-xs text-slate-500 flex items-center justify-between">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              Estadio Antonio Maceo, Santiago de Cuba
            </span>
            <span className="font-bold text-blue-600">Transmisión Audio en Vivo</span>
          </div>
        </div>

        {/* Historic Flashback */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl">
              ⭐
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Hito Histórico: Copa del Mundo Francia 1938</h3>
              <p className="text-xs text-slate-500">Cuba, primer país del Caribe en un Mundial</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
            Cuba hizo historia en el Mundial de Francia 1938 al derrotar a Rumania 2-1 en el partido de desempate con goles de Héctor Socorro y Tomás Fernández, alcanzando los cuartos de final de la Copa del Mundo.
          </p>

          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 text-xs text-slate-600">
            <strong>Goleador Legendario:</strong> Juan Tuñas ("El Romperredes") y Héctor Socorro.
          </div>
        </div>
      </div>

      {/* Roster Overview */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
        <h3 className="font-bold text-slate-900 text-lg mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-600" />
          <span>Figuras Convocadas de la Selección</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {CUBAN_LEGIONARIOS.map((player) => (
            <div key={player.id} className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-3">
              <img
                src={player.photoUrl}
                alt={player.name}
                className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="min-w-0">
                <h4 className="font-bold text-xs sm:text-sm text-slate-900 truncate">{player.name}</h4>
                <p className="text-[11px] text-blue-600 font-medium truncate">{player.currentClub}</p>
                <p className="text-[10px] text-slate-400 font-mono">{player.position}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
