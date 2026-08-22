import { useEffect, useState, useCallback } from 'react';
import { Plus, Trash2, LoaderCircle, ImageOff, X } from 'lucide-react';
import AjoutCatModal from './catAjoutModal';

const API_URL = 'http://localhost:3001';
// Doit correspondre au dossier de stockage configuré côté backend
// (diskStorage destination: './uploads/categorie/vente') servi en statique.
const IMAGE_BASE_URL = `${API_URL}/uploads/categorie/vente`;

interface CategorieItem {
  id: string;
  nom: string;
  domaine: string;
  imageCategorie?: string | null;
}

export default function Categorie() {
  const [categories, setCategories] = useState<CategorieItem[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState<string | null>(null);
  const [modalAjoutOuvert, setModalAjoutOuvert] = useState(false);
  const [aSupprimer, setASupprimer] = useState<CategorieItem | null>(null);
  const [suppressionEnCours, setSuppressionEnCours] = useState(false);

  const fetchCategories = useCallback(async () => {
    setChargement(true);
    setErreur(null);
    try {
      const res = await fetch(`${API_URL}/categories`);
      if (!res.ok) throw new Error('Impossible de charger les catégories');
      const data = await res.json();
      setCategories(data);
    } catch (err: any) {
      setErreur(err?.message || 'Impossible de charger les catégories');
    } finally {
      setChargement(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const confirmerSuppression = async () => {
    if (!aSupprimer) return;
    setSuppressionEnCours(true);
    try {
      const res = await fetch(`${API_URL}/categories/${aSupprimer.id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Suppression impossible');
      setCategories((prev) => prev.filter((c) => c.id !== aSupprimer.id));
      setASupprimer(null);
    } catch (err) {
      // On garde le modal ouvert et on affiche l'erreur dessus
      setErreur('La suppression a échoué, réessaie.');
    } finally {
      setSuppressionEnCours(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* En-tête avec bouton d'ajout */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-black/40">
          {categories.length} catégorie{categories.length > 1 ? 's' : ''}
        </p>
        <button
          onClick={() => setModalAjoutOuvert(true)}
          className="flex items-center gap-2 rounded-lg bg-[#ff7900] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          Ajouter une catégorie
        </button>
      </div>

      {/* Contenu */}
      {chargement ? (
        <div className="flex h-64 items-center justify-center">
          <LoaderCircle className="h-6 w-6 animate-spin text-[#ff7900]" />
        </div>
      ) : erreur && categories.length === 0 ? (
        <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-red-200 bg-red-50">
          <p className="text-sm text-red-500">{erreur}</p>
        </div>
      ) : categories.length === 0 ? (
        <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-black/10 bg-white">
          <p className="text-sm text-black/40">Aucune catégorie pour le moment</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="group relative overflow-hidden shadow-2xl rounded-2xl border border-gray-300 bg-white"
            >
              <button
                onClick={() => setASupprimer(cat)}
                className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-red-500 opacity-0 shadow-sm transition-opacity group-hover:opacity-100 hover:bg-red-50"
                title="Supprimer"
              >
                <Trash2 className="h-4 w-4" />
              </button>

              <div className="flex h-32 items-center justify-center bg-black/5">
                {cat.imageCategorie ? (
                  <img
                    src={`${IMAGE_BASE_URL}/${cat.imageCategorie}`}
                    alt={cat.nom}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ImageOff className="h-6 w-6 text-black/20" />
                )}
              </div>

              <div className="p-3">
                <p className="truncate text-sm font-semibold text-[#141414]">
                  {cat.nom}
                </p>
                <p className="truncate text-xs text-black/40">{cat.domaine}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal d'ajout */}
      <AjoutCatModal
        isOpen={modalAjoutOuvert}
        onClose={() => setModalAjoutOuvert(false)}
        onCreated={fetchCategories}
      />

      {/* Modal de confirmation de suppression */}
      {aSupprimer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#141414]">
                Supprimer la catégorie
              </h2>
              <button
                onClick={() => setASupprimer(null)}
                className="rounded-full p-1 text-black/40 hover:bg-black/5 hover:text-black"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mb-6 text-sm text-black/60">
              Es-tu sûr de vouloir supprimer{' '}
              <span className="font-medium text-[#141414]">
                {aSupprimer.nom}
              </span>{' '}
              ? Cette action est irréversible.
            </p>

            {erreur && (
              <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
                {erreur}
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setASupprimer(null)}
                className="flex-1 rounded-lg border border-black/10 py-2.5 text-sm font-medium text-[#141414] hover:bg-black/5"
              >
                Annuler
              </button>
              <button
                onClick={confirmerSuppression}
                disabled={suppressionEnCours}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-500 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {suppressionEnCours ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                ) : (
                  'Supprimer'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}