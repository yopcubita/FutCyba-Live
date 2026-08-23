import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { X, LogOut, CheckCircle2, ShieldCheck, Heart, WifiOff, Wifi, Save, Award } from 'lucide-react';
import { CUBAN_TEAMS } from '../data/mockFootballData';
import { fetchUserProfile, updateUserFavorites, updateUserDataSaver } from '../services/firestoreService';

interface UserProfileModalProps {
  user: User;
  onClose: () => void;
  onLogout: () => void;
  dataSaverMode: boolean;
  onToggleDataSaver: () => void;
}

export function UserProfileModal({
  user,
  onClose,
  onLogout,
  dataSaverMode,
  onToggleDataSaver
}: UserProfileModalProps) {
  const [favoriteTeams, setFavoriteTeams] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    fetchUserProfile(user.uid).then(profile => {
      if (profile?.favoriteTeams) {
        setFavoriteTeams(profile.favoriteTeams);
      }
    });
  }, [user.uid]);

  const toggleTeam = (teamId: string) => {
    setFavoriteTeams(prev => 
      prev.includes(teamId) 
        ? prev.filter(id => id !== teamId)
        : [...prev, teamId]
    );
  };

  const handleSaveFavorites = async () => {
    setIsSaving(true);
    try {
      await updateUserFavorites(user.uid, favoriteTeams);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2500);
    } catch (e) {
      console.error('Error saving favorites:', e);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* User Profile Header */}
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
          {user.photoURL ? (
            <img 
              src={user.photoURL} 
              alt={user.displayName || 'User'} 
              className="w-16 h-16 rounded-2xl border-2 border-blue-600 object-cover shadow-md"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white font-black text-2xl flex items-center justify-center shadow-md">
              {user.displayName?.[0] || 'U'}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h3 className="font-black text-xl text-slate-900 truncate">
                {user.displayName || 'Aficionado de Fútbol'}
              </h3>
              <span className="p-1 bg-emerald-50 text-emerald-600 rounded-full">
                <CheckCircle2 className="w-4 h-4" />
              </span>
            </div>
            <p className="text-xs text-slate-500 truncate">{user.email}</p>
            <span className="inline-block mt-1 px-2 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-bold rounded-md">
              Cuenta Sincronizada con Firestore
            </span>
          </div>
        </div>

        {/* Settings & Preferences */}
        <div className="space-y-6">
          {/* Data Saver Mode */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                {dataSaverMode ? <WifiOff className="w-5 h-5" /> : <Wifi className="w-5 h-5" />}
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900">Modo Ahorro de Datos (Cuba)</h4>
                <p className="text-xs text-slate-500">Reduce consumo de megas en datos móviles Etecsa.</p>
              </div>
            </div>

            <button
              onClick={onToggleDataSaver}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-colors ${
                dataSaverMode
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {dataSaverMode ? 'Activado' : 'Desactivado'}
            </button>
          </div>

          {/* Favorite Teams Selection */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                  <Heart className="w-4 h-4 text-red-500 fill-current" />
                  <span>Equipos Favoritos de Cuba</span>
                </h4>
                <p className="text-xs text-slate-400">Selecciona tus provincias preferidas para seguir sus partidos.</p>
              </div>

              <button
                onClick={handleSaveFavorites}
                disabled={isSaving}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-sm transition-colors"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isSaving ? 'Guardando...' : saveSuccess ? '¡Guardado!' : 'Guardar'}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-48 overflow-y-auto p-1 scrollbar-thin">
              {CUBAN_TEAMS.map((team) => {
                const isSelected = favoriteTeams.includes(team.id);
                return (
                  <button
                    key={team.id}
                    onClick={() => toggleTeam(team.id)}
                    className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/80 text-blue-900 font-bold shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    <span className="text-lg shrink-0">{team.badge}</span>
                    <span className="text-xs truncate">{team.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Logout Action */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-400">Sesión iniciada con Google</span>
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-700 rounded-xl text-xs font-bold transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
