import { useCallback, useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';

const API_URL = 'http://localhost:3001';

interface UtilisateurLite {
  id: string;
  nomUtilisateur?: string;
  email?: string;
  photo?: string;
}

interface ProfilLite {
  id: string;
  nom?: string;
  utilisateur: UtilisateurLite | null;
}

export type SignalementItem =
  | {
      id: string;
      motif: string;
      date: string;
      type: 'message';
      contenuMessage: string | null;
      expediteur: UtilisateurLite | null;
      destinataire: UtilisateurLite | null;
      messageId: string;
    }
  | {
      id: string;
      motif: string;
      date: string;
      type: 'publication';
      publication: { id: string; description: string; images: string[] };
      utilisateur: UtilisateurLite | null;
      profil: ProfilLite | null;
    }
  | {
      id: string;
      motif: string;
      date: string;
      type: 'produitService';
      produitService: { id: string; nom: string; images: string[] };
      profil: ProfilLite | null;
    }
  | {
      id: string;
      motif: string;
      date: string;
      type: 'profil';
      profil: ProfilLite;
    }
  | {
      id: string;
      motif: string;
      date: string;
      type: 'inconnu';
    };

export function useSignalement() {
  const [signalements, setSignalements] = useState<SignalementItem[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState<string | null>(null);

  const [suspensionEnCours, setSuspensionEnCours] = useState(false);
  const [suppressionEnCours, setSuppressionEnCours] = useState(false);

  const socketRef = useRef<Socket | null>(null);

  // ── Connexion websocket (nécessaire pour l'action de suspension) ──
  useEffect(() => {
    const socket = io(API_URL);
    socketRef.current = socket;

    return () => {
      socket.disconnect();
    };
  }, []);

  // ── Liste des signalements (REST) ──
  const fetchSignalements = useCallback(async () => {
    setChargement(true);
    setErreur(null);
    try {
      const res = await fetch(`${API_URL}/signalements`);
      if (!res.ok) throw new Error('Impossible de charger les signalements');
      const data = await res.json();
      setSignalements(data);
    } catch (err: any) {
      setErreur(err?.message || 'Impossible de charger les signalements');
    } finally {
      setChargement(false);
    }
  }, []);

  useEffect(() => {
    fetchSignalements();
  }, [fetchSignalements]);

  // ── Suspendre un utilisateur (websocket, via ChatGateway) ──
 const suspendreUtilisateur = useCallback(
  (
    utilisateurId: string,
    motif: string,
    dateFinSuspension?: string,
    signalementId?: string,
  ) => {
    return new Promise<void>((resolve, reject) => {
      const socket = socketRef.current;
      if (!socket) {
        reject(new Error('Connexion temps réel indisponible'));
        return;
      }

      setSuspensionEnCours(true);

      const nettoyer = () => {
        socket.off('utilisateurSuspendu', onSuccess);
        socket.off('error', onError);
        setSuspensionEnCours(false);
      };

      const onSuccess = (payload: { signalementId?: string }) => {
        nettoyer();
        // Retire le signalement traité de la liste locale
        if (payload?.signalementId) {
          setSignalements((prev) =>
            prev.filter((s) => s.id !== payload.signalementId),
          );
        }
        resolve();
      };
const onError = (payload: { message?: string; signalementId?: string }) => {
  nettoyer();
  // Le signalement a pu être supprimé côté serveur (cas "déjà suspendu")
  // même si l'opération globale a échoué : on le retire quand même.
  if (payload?.signalementId) {
    setSignalements((prev) =>
      prev.filter((s) => s.id !== payload.signalementId),
    );
  }
  reject(new Error(payload?.message || 'Erreur lors de la suspension'));
};

      socket.once('utilisateurSuspendu', onSuccess);
      socket.once('error', onError);

      socket.emit('suspendreUtilisateur', {
        utilisateurId,
        motif,
        dateFinSuspension,
        signalementId,
      });
    });
  },
  [],
);

  // ── Supprimer une publication signalée + ses photos (REST) ──
  const supprimerPublication = useCallback(
    async (publicationId: string) => {
      setSuppressionEnCours(true);
      try {
        const res = await fetch(
          `${API_URL}/signalements/publication/${publicationId}`,
          { method: 'DELETE' },
        );
        if (!res.ok) throw new Error('Suppression de la publication impossible');
        await fetchSignalements();
      } finally {
        setSuppressionEnCours(false);
      }
    },
    [fetchSignalements],
  );

  return {
    signalements,
    chargement,
    erreur,
    fetchSignalements,
    suspendreUtilisateur,
    suspensionEnCours,
    supprimerPublication,
    suppressionEnCours,
  };
}