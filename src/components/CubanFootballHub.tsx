import { useState } from 'react';
import { Trophy, MapPin, Globe, Star, Shield, Users, Search } from 'lucide-react';
import { CUBAN_TEAMS, CUBAN_LEGIONARIOS, CUBAN_STANDINGS } from '../data/mockFootballData';
import { LegionarioPlayer } from '../types';
import { TeamBadge } from './TeamBadge';
import { TEAM_BADGES } from '../data/teamBadges';

export function CubanFootballHub() {
  const [activeSubTab, setActiveSubTab] = useState<'teams' | 'legionarios' | 'history'>('teams');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLegionario, setSelectedLegionario] = useState<LegionarioPlayer | null>(null);

  const filteredTeams = CUBAN_TEAMS.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredLegionarios = CUBAN_LEGIONARIOS.filter(l =>
    l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.currentClub.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-900 via-blue-800 to-red-900 text-white p-6 sm:p-8 shadow-lg border border-blue-700/30">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-bold mb-3 border border-white/20">
            <span>🇨🇺</span>
            <span>Balompié Nacional</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight mb-2">
            Campeonato Nacional & Legionarios
          </h2>
          <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed mb-6">
            Sigue a las 12 selecciones provinciales de Cuba, sus estadios históricos y el desempeño de los futbolistas cubanos que triunfan en ligas internacionales.
          </p>

          {/* Sub tabs */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveSubTab('teams')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeSubTab === 'teams'
                  ? 'bg-white text-blue-900 shadow-md'
                  : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              ⚽ Equipos Provinciales ({CUBAN_TEAMS.length})
            </button>

            <button
              onClick={() => setActiveSubTab('legionarios')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeSubTab === 'legionarios'
                  ? 'bg-white text-blue-900 shadow-md'
                  : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              🌍 Legionarios en el Exterior ({CUBAN_LEGIONARIOS.length})
            </button>

            <button
              onClick={() => setActiveSubTab('history')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeSubTab === 'history'
                  ? 'bg-white text-blue-900 shadow-md'
                  : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              🏆 Palmarés Histórico
            </button>
          </div>
        </div>
      </div>

      {/* Search Filter Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={activeSubTab === 'teams' ? "Buscar equipo o provincia..." : "Buscar legionario, club o país..."}
          className="w-full pl-11 pr-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm text-slate-800"
        />
      </div>

      {/* TAB 1: PROVINCIAL TEAMS */}
      {activeSubTab === 'teams' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTeams.map((team) => (
            <div
              key={team.id}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center shadow-inner overflow-hidden p-1">
                    <TeamBadge badge={team.badge} name={team.name} size="lg" />
                  </div>
                  <span className="px-2.5 py-1 bg-blue-50 text-blue-700 font-mono font-bold text-xs rounded-lg">
                    {team.shortName}
                  </span>
                </div>

                <h3 className="font-extrabold text-slate-900 text-base mb-1">{team.name}</h3>
                <p className="text-xs text-slate-500 flex items-center gap-1 mb-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{team.city}, Cuba</span>
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600 flex items-center justify-between">
                <span className="text-slate-400">Sede:</span>
                <span className="font-semibold text-slate-800 truncate ml-2">{team.stadium}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: LEGIONARIOS */}
      {activeSubTab === 'legionarios' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLegionarios.map((leg) => (
            <div
              key={leg.id}
              onClick={() => setSelectedLegionario(leg)}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden cursor-pointer group"
            >
              <div className="h-44 bg-slate-900 relative overflow-hidden">
                <img
                  src={leg.photoUrl}
                  alt={leg.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="flex items-center gap-1.5 text-xs text-amber-400 font-bold mb-1">
                    <Globe className="w-3.5 h-3.5" />
                    <span>{leg.country} • {leg.league}</span>
                  </div>
                  <h3 className="font-bold text-lg leading-tight">{leg.name}</h3>
                  <p className="text-xs text-slate-300 font-medium">{leg.currentClub}</p>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div className="grid grid-cols-3 gap-2 text-center text-xs py-2 bg-slate-50 rounded-xl border border-slate-100">
                  <div>
                    <span className="block text-slate-400 font-semibold text-[10px]">Posición</span>
                    <span className="font-bold text-slate-800">{leg.position.split('/')[0]}</span>
                  </div>
                  <div>
                    <span className="block text-slate-400 font-semibold text-[10px]">Internacional</span>
                    <span className="font-bold text-blue-600">{leg.caps} partidos</span>
                  </div>
                  <div>
                    <span className="block text-slate-400 font-semibold text-[10px]">Goles Selección</span>
                    <span className="font-bold text-emerald-600">{leg.goals}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {leg.bio}
                </p>

                <div className="text-[11px] text-blue-600 font-bold flex items-center justify-between pt-1">
                  <span>Origen: {leg.hometown}</span>
                  <span className="group-hover:translate-x-1 transition-transform">Ver perfil →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: PALMARÉS HISTÓRICO */}
      {activeSubTab === 'history' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center text-2xl font-black">
              🏆
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">Máximos Campeones Nacionales de Cuba</h3>
              <p className="text-xs text-slate-500">Historial de títulos del Campeonato Nacional de Fútbol de Cuba</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
              <div className="mb-2">
                <TeamBadge badge={TEAM_BADGES['villa_clara']} name="FC Villa Clara" size="md" />
              </div>
              <h4 className="font-black text-slate-900 text-lg">FC Villa Clara</h4>
              <span className="text-2xl font-black text-amber-600 font-mono">14 Títulos</span>
              <p className="text-xs text-slate-600 mt-1">El "Expreso del Centro", máximo ganador histórico.</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="mb-2">
                <TeamBadge badge={TEAM_BADGES['la_habana']} name="FC La Habana" size="md" />
              </div>
              <h4 className="font-black text-slate-900 text-lg">FC La Habana</h4>
              <span className="text-2xl font-black text-blue-600 font-mono">6 Títulos</span>
              <p className="text-xs text-slate-600 mt-1">Monarcas de la capital y múltiples subcampeonatos.</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="mb-2">
                <TeamBadge badge={TEAM_BADGES['pinar_del_rio']} name="FC Pinar del Río" size="md" />
              </div>
              <h4 className="font-black text-slate-900 text-lg">FC Pinar del Río</h4>
              <span className="text-2xl font-black text-emerald-600 font-mono">7 Títulos</span>
              <p className="text-xs text-slate-600 mt-1">Histórico finalista de la Copa de Campeones de la Concacaf 1989.</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="mb-2">
                <TeamBadge badge={TEAM_BADGES['cienfuegos']} name="FC Cienfuegos" size="md" />
              </div>
              <h4 className="font-black text-slate-900 text-lg">FC Cienfuegos</h4>
              <span className="text-2xl font-black text-blue-800 font-mono">5 Títulos</span>
              <p className="text-xs text-slate-600 mt-1">Los Marineros de Cienfuegos, potencia del centro del país.</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="mb-2">
                <TeamBadge badge={TEAM_BADGES['santiago_de_cuba']} name="FC Santiago de Cuba" size="md" />
              </div>
              <h4 className="font-black text-slate-900 text-lg">FC Santiago de Cuba</h4>
              <span className="text-2xl font-black text-red-600 font-mono">3 Títulos</span>
              <p className="text-xs text-slate-600 mt-1">Tricampeones consecutivos (2017, 2018, 2019).</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="mb-2">
                <TeamBadge badge={TEAM_BADGES['ciego_de_avila']} name="FC Ciego de Ávila" size="md" />
              </div>
              <h4 className="font-black text-slate-900 text-lg">FC Ciego de Ávila</h4>
              <span className="text-2xl font-black text-amber-500 font-mono">5 Títulos</span>
              <p className="text-xs text-slate-600 mt-1">Los Tiburones de Morón, campeones en la década del 2000.</p>
            </div>
          </div>
        </div>
      )}

      {/* Legionario Detail Modal */}
      {selectedLegionario && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 relative">
            <button
              onClick={() => setSelectedLegionario(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              ✕
            </button>

            <div className="flex items-center gap-4 mb-4">
              <img
                src={selectedLegionario.photoUrl}
                alt={selectedLegionario.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-blue-600"
                referrerPolicy="no-referrer"
              />
              <div>
                <h3 className="font-black text-xl text-slate-900">{selectedLegionario.name}</h3>
                <p className="text-xs font-semibold text-blue-600">{selectedLegionario.currentClub}</p>
                <p className="text-xs text-slate-400">{selectedLegionario.league} ({selectedLegionario.country})</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4 text-xs bg-slate-50 p-3 rounded-2xl border border-slate-100">
              <div>
                <span className="text-slate-400 block font-semibold">Lugar de Nacimiento:</span>
                <span className="font-bold text-slate-800">{selectedLegionario.hometown}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">Edad:</span>
                <span className="font-bold text-slate-800">{selectedLegionario.age} años</span>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">Partidos con Cuba:</span>
                <span className="font-bold text-blue-600">{selectedLegionario.caps}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">Goles con Cuba:</span>
                <span className="font-bold text-emerald-600">{selectedLegionario.goals}</span>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed mb-6">
              {selectedLegionario.bio}
            </p>

            <button
              onClick={() => setSelectedLegionario(null)}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm transition-colors shadow-md"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
