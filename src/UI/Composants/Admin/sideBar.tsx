import {
  Home,
  ScrollText,
  Flag,
  LogOut,
  X,
  Tags,
} from 'lucide-react';
import { Onglet } from '../../Ecrans/AdminUI';
import { useAuth } from '../../../Context/Authcontext';


interface SidebarProps {
  ongletActif: Onglet;
  setOngletActif: (o: Onglet) => void;
  isOpen: boolean;
  onClose: () => void;
}
 
const items: { id: Onglet; label: string; icon: typeof Home }[] = [
  { id: 'accueil', label: 'Accueil', icon: Home },
  { id: 'categories', label: 'Categories', icon: Tags },
  { id: 'logs', label: 'Logs', icon: ScrollText },
  { id: 'signalement', label: 'Signalements', icon: Flag },
];
 
export default function Sidebar({
  ongletActif,
  setOngletActif,
  isOpen,
  onClose,
}: SidebarProps) {
  const { admin, logout } = useAuth();
 
  const choisirOnglet = (id: Onglet) => {
    setOngletActif(id);
    onClose(); // referme la sidebar sur mobile après sélection
  };
 
  return (
    <>
      {/* Overlay mobile */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
        />
      )}
 
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-screen w-64 shrink-0 transform flex-col bg-[#141414] text-white transition-transform duration-200 ease-in-out md:static md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#ff7900] text-lg font-bold shadow-lg shadow-[#ff7900]/30">
           <img src="/images/logoBlanc.png" alt="Logo" /> 
            </div>
            <div>
              <p className="text-sm font-semibold leading-tight">Espace Admin</p>
              <p className="text-xs text-white/40">Panneau de gestion</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-white/50 hover:bg-white/10 hover:text-white md:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
 
        <div className="mx-5 h-px bg-white/10" />
 
        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          {items.map(({ id, label, icon: Icon }) => {
            const actif = ongletActif === id;
            return (
              <button
                key={id}
                onClick={() => choisirOnglet(id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  actif
                    ? 'bg-[#ff7900] text-white shadow-md shadow-[#ff7900]/20'
                    : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            );
          })}
        </nav>
 
        <div className="mx-5 h-px bg-white/10" />
 
        {/* Profil + déconnexion */}
        <div className="px-3 py-4">
          <div className="mb-2 flex items-center gap-3 rounded-lg px-3 py-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-semibold uppercase">
              {admin?.nomUtilisateur?.slice(0, 2) || 'AD'}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">
                {admin?.nomUtilisateur || 'Administrateur'}
              </p>
              <p className="text-xs text-white/40">Connecté</p>
            </div>
          </div>
 
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/60 transition-colors hover:bg-red-500/10 hover:text-red-400"
          >
            <LogOut className="h-4 w-4" />
            Déconnexion
          </button>
        </div>
      </aside>
    </>
  );
}