import { useEffect, useState } from "react";

/**
 * Aide
 * ---------------------------------------------------------------------------
 * Petite carte d'aide façon "tips de jeu vidéo" : affiche un texte prédéfini
 * parmi une liste, et swipe automatiquement vers le suivant après un délai.
 * Logo rond (placeholder pour l'instant) en absolute, légèrement transparent,
 * teinté violet pour rester dans l'univers visuel de l'écran d'auth.
 */

export type AideProps = {
  /** Textes prédéfinis affichés à tour de rôle. */
  tips?: string[];
  /** Délai entre deux textes, en ms. */
  intervalMs?: number;
  className?: string;
};

const DEFAULT_TIPS = [
  "Astuce : active la double authentification pour sécuriser ton compte.",
  "Le savais-tu ? Tu peux te connecter en un clic avec Google ou Apple.",
  "Un mot de passe fort mélange majuscules, chiffres et symboles.",
  "Ton numéro sert uniquement à vérifier ton compte, rien d'autre.",
  "Besoin d'aide ? Le lien « mot de passe oublié » est toujours en bas.",
];

const FADE_MS = 300;

export default function Aide({
  tips = DEFAULT_TIPS,
  intervalMs = 5000,
  className = "",
}: AideProps) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (tips.length <= 1) return;

    const timer = setInterval(() => {
      setVisible(false);
      window.setTimeout(() => {
        setIndex((i) => (i + 1) % tips.length);
        setVisible(true);
      }, FADE_MS);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [tips, intervalMs]);

  return (
    <div
      className={`relative w-60 sm:w-72 rounded-2xl bg-white/5 backdrop-blur-xl border border-purple-400/20 shadow-[0_0_40px_-15px_rgba(168,85,247,0.45)] pt-8 pb-4 px-4 ${className}`}
    >
      {/* Logo rond, en absolute en haut à gauche, légèrement transparent */}
      <div className="absolute -top-6 -left-3 w-12 h-12 rounded-full bg-purple-500/25 border border-purple-300/30 backdrop-blur-md flex items-center justify-center shadow-[0_0_18px_-4px_rgba(168,85,247,0.6)]">
        <span className="lg:text-md text-[10px] font-bold text-white/80 tracking-tight">
          LOGO
        </span>
      </div>

      <p
        className="text-[11px] lg:text-sm sm:text-xs text-white/70 leading-relaxed transition-opacity ease-in-out"
        style={{
          opacity: visible ? 1 : 0,
          transitionDuration: `${FADE_MS}ms`,
        }}
      >
        {tips[index]}
      </p>

      {/* Petits points indicateurs (comme un carousel) */}
      {tips.length > 1 && (
        <div className="flex items-center gap-1 mt-3">
          {tips.map((_, i) => (
            <span
              key={i}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === index ? "w-4 bg-purple-400/80" : "w-1 bg-white/20"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}