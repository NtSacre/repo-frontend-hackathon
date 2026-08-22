import { FormEvent, useRef, useState } from 'react';
import { X, ImagePlus, LoaderCircle } from 'lucide-react';

const API_URL = 'http://localhost:3001';

interface AjoutCatModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: () => void; // appelé après création réussie (pour rafraîchir les stats)
}

export default function AjoutCatModal({
  isOpen,
  onClose,
  onCreated,
}: AjoutCatModalProps) {
  const [nom, setNom] = useState('');
  const [domaine, setDomaine] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const resetEtFermer = () => {
    setNom('');
    setDomaine('');
    setImage(null);
    setPreview(null);
    setErreur(null);
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!nom) {
      setErreur('Le nom est requis');
      return;
    }

    setErreur(null);
    setChargement(true);

    const formData = new FormData();
    formData.append('nom', nom);
    formData.append('domaine', domaine);
    if (image) {
      formData.append('imageCategorie', image);
    }

    try {
      const res = await fetch(`${API_URL}/categories/create`, {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        throw new Error('Impossible de créer la catégorie');
      }

      onCreated();
      resetEtFermer();
    } catch (err: any) {
      setErreur(err?.message || 'Impossible de créer la catégorie');
    } finally {
      setChargement(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#141414]">
            Créer une catégorie
          </h2>
          <button
            onClick={resetEtFermer}
            className="rounded-full p-1 text-black/40 hover:bg-black/5 hover:text-black"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {erreur && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
              {erreur}
            </div>
          )}

          <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-black/50">
            Nom
          </label>
          <input
            type="text"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            className="mb-4 w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[#ff7900]"
            placeholder="Ex: Électronique"
          />

          <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-black/50">
            Domaine
          </label>
          <input
            type="text"
            value={domaine}
            onChange={(e) => setDomaine(e.target.value)}
            className="mb-4 w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-[#ff7900]"
            placeholder="Ex: Vente"
          />

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mb-4 flex w-full items-center justify-center gap-2 rounded-lg bg-black/5 py-2.5 text-sm font-medium text-[#141414] hover:bg-black/10"
          >
            <ImagePlus className="h-4 w-4" />
            {image ? "Changer l'image" : 'Choisir une image'}
          </button>

          {preview && (
            <img
              src={preview}
              alt="Aperçu"
              className="mb-4 h-32 w-32 rounded-lg object-cover"
            />
          )}

          <button
            type="submit"
            disabled={chargement}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#ff7900] py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {chargement ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Création...
              </>
            ) : (
              'Créer la catégorie'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}