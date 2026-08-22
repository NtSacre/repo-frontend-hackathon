
export type VerifieCodeProps = {
  onGoToConnexion?: () => void;
};

/**
 * VerifieCode
 * ---------------------------------------------------------------------------
 * Coquille volontairement vide : à personnaliser plus tard (champs de code,
 * countdown, renvoi de code, etc.). Gardée dans le même style de carte que
 * les autres écrans pour rester cohérente une fois intégrée au switch.
 */
export default function VerifieCode({ onGoToConnexion }: VerifieCodeProps) {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="rounded-3xl bg-white/[0.04] backdrop-blur-2xl border border-white/10 shadow-[0_0_60px_-20px_rgba(168,85,247,0.45)] px-6 sm:px-8 py-8 min-h-[260px] flex items-center justify-center">
        {/* À personnaliser : champs de vérification du code */}
      </div>

      {onGoToConnexion && (
        <button
          onClick={onGoToConnexion}
          className="mt-6 w-full text-center text-xs sm:text-sm text-white/50 hover:text-white transition-colors"
        >
          Retour à la <span className="text-purple-300 font-medium">connexion</span>
        </button>
      )}
    </div>
  );
}