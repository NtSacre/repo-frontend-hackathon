import { useEffect, useState, useCallback } from 'react';
import { Users, UserRound, Tags,  LoaderCircle } from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';
import AjoutCatModal from './catAjoutModal';

const API_URL = 'http://localhost:3001';

interface Stats {
  utilisateurs: { total: number };
  profils: { total: number; vendeur: number; prestataire: number };
  categories: { total: number };
}


const COULEURS = ['#ff7900', '#141414'];
 
export default function Accueil() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState<string | null>(null);
  const [modalOuvert, setModalOuvert] = useState(false);
 
  const fetchStats = useCallback(async () => {
    setChargement(true);
    setErreur(null);
    try {
      const res = await fetch(`${API_URL}/admin/stats`);
      if (!res.ok) throw new Error('Impossible de charger les statistiques');
      const data = await res.json();
      setStats(data);
    } catch (err: any) {
      setErreur(err?.message || 'Impossible de charger les statistiques');
    } finally {
      setChargement(false);
    }
  }, []);
 
  useEffect(() => {
    fetchStats();
  }, [fetchStats]);
 
  if (chargement) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoaderCircle className="h-6 w-6 animate-spin text-[#ff7900]" />
      </div>
    );
  }
 
  if (erreur || !stats) {
    return (
      <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-red-200 bg-red-50">
        <p className="text-sm text-red-500">{erreur || 'Erreur inconnue'}</p>
      </div>
    );
  }
 
  const donneesPie = [
    { name: 'Vendeurs', value: stats.profils.vendeur },
    { name: 'Prestataires', value: stats.profils.prestataire },
  ];
 
  return (
    <div className="space-y-6">
      {/* Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <CarteStat
          icone={<Users className="h-5 w-5" />}
          label="Utilisateurs"
          valeur={stats.utilisateurs.total}
          couleur="#3b82f6"
        />
        <CarteStat
          icone={<UserRound className="h-5 w-5" />}
          label="Profils"
          valeur={stats.profils.total}
          couleur="#8b5cf6"
        />
        <CarteStat
          icone={<Tags className="h-5 w-5" />}
          label="Catégories"
          valeur={stats.categories.total}
          couleur="#ff7900"
        />
      </div>
 
      {/* Diagramme circulaire */}
      <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-sm font-semibold text-[#141414]">
          Répartition des profils : Vente vs Service
        </h2>
 
        {stats.profils.total === 0 ? (
          <div className="flex h-64 items-center justify-center text-sm text-black/40">
            Aucun profil pour le moment
          </div>
        ) : (
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donneesPie}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="60%"
                  outerRadius="85%"
                  paddingAngle={2}
                >
                  {donneesPie.map((_, index) => (
                    <Cell key={index} fill={COULEURS[index % COULEURS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
 
      <AjoutCatModal
        isOpen={modalOuvert}
        onClose={() => setModalOuvert(false)}
        onCreated={fetchStats}
      />
    </div>
  );
}
 
function CarteStat({
  icone,
  label,
  valeur,
  action,
  couleur = '#ff7900',
}: {
  icone: React.ReactNode;
  label: string;
  valeur: number;
  action?: React.ReactNode;
  couleur?: string;
}) {
  return (
    <div className="group flex items-center justify-between rounded-2xl border border-black/5 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center gap-3">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl shadow-sm transition-transform group-hover:scale-105"
          style={{
            background: `linear-gradient(135deg, ${couleur}22, ${couleur}0d)`,
            color: couleur,
          }}
        >
          {icone}
        </div>
        <div>
          <p className="text-2xl font-bold tracking-tight text-[#141414]">
            {valeur}
          </p>
          <p className="text-xs font-medium text-black/40">{label}</p>
        </div>
      </div>
      {action}
    </div>
  );
}