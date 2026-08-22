import React, { useMemo } from "react";

/**
 * GradientBackground
 * ---------------------------------------------------------------------------
 * Fond sombre avec des taches de dégradé violet floues, en mouvement lent et
 * continu. Quand `activeKey` change (par ex. au changement d'écran d'auth),
 * les taches migrent vers de nouvelles positions cibles pour donner
 * l'impression que le décor "réagit" au changement.
 *
 * 100% autonome et réutilisable : il suffit de le monter en position
 * absolue/fixed derrière le contenu (voir AuthUI.tsx).
 */

type BlobConfig = {
  size: number; // en vw, garde les proportions responsives
  color: string;
  positions: Record<string, { top: string; left: string }>;
  floatDuration: string;
  floatDelay: string;
};

const DEFAULT_POSITIONS = {
  connexion: { top: "10%", left: "12%" },
  inscription: { top: "60%", left: "70%" },
  verifie: { top: "20%", left: "68%" },
  reset: { top: "70%", left: "18%" },
};

const BLOBS: BlobConfig[] = [
  {
    size: 42,
    color: "rgba(124, 58, 237, 0.55)", // violet-600
    positions: {
      connexion: { top: "8%", left: "10%" },
      inscription: { top: "65%", left: "72%" },
      verifie: { top: "15%", left: "65%" },
      reset: { top: "72%", left: "12%" },
    },
    floatDuration: "14s",
    floatDelay: "0s",
  },
  {
    size: 36,
    color: "rgba(168, 85, 247, 0.45)", // purple-500
    positions: {
      connexion: { top: "68%", left: "78%" },
      inscription: { top: "10%", left: "18%" },
      verifie: { top: "70%", left: "20%" },
      reset: { top: "12%", left: "70%" },
    },
    floatDuration: "18s",
    floatDelay: "1.2s",
  },
  {
    size: 30,
    color: "rgba(91, 33, 182, 0.5)", // violet-800
    positions: {
      connexion: { top: "72%", left: "22%" },
      inscription: { top: "20%", left: "75%" },
      verifie: { top: "68%", left: "72%" },
      reset: { top: "18%", left: "20%" },
    },
    floatDuration: "20s",
    floatDelay: "0.6s",
  },
  {
    size: 26,
    color: "rgba(217, 70, 239, 0.35)", // fuchsia-500 (touche de contraste)
    positions: {
      connexion: { top: "30%", left: "82%" },
      inscription: { top: "78%", left: "30%" },
      verifie: { top: "35%", left: "12%" },
      reset: { top: "80%", left: "68%" },
    },
    floatDuration: "16s",
    floatDelay: "2s",
  },
];

export type GradientBackgroundProps = {
  /** Clé de la vue active (connexion | inscription | verifie | reset | ...).
   * Le fond se réorganise en douceur à chaque changement de clé. */
  activeKey: string;
  className?: string;
};

export default function GradientBackground({
  activeKey,
  className = "",
}: GradientBackgroundProps) {
  const key = useMemo(
    () => (activeKey in DEFAULT_POSITIONS ? activeKey : "connexion"),
    [activeKey]
  );

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#0a0a12] ${className}`}
      aria-hidden="true"
    >
      {/* style injecté localement : keyframes de flottement + fondu global */}
      <style>{`
        @keyframes auth-blob-float {
          0%   { transform: translate3d(0, 0, 0) scale(1); }
          50%  { transform: translate3d(3%, -4%, 0) scale(1.08); }
          100% { transform: translate3d(0, 0, 0) scale(1); }
        }
        @keyframes auth-grain {
          0%, 100% { opacity: 0.05; }
          50% { opacity: 0.08; }
        }
      `}</style>

      {BLOBS.map((blob, i) => {
        const pos = blob.positions[key];
        return (
          <div
            key={i}
            className="absolute rounded-full transition-[top,left] ease-[cubic-bezier(0.22,1,0.36,1)] duration-[1400ms]"
            style={{
              top: pos.top,
              left: pos.left,
              width: `${blob.size}vw`,
              height: `${blob.size}vw`,
              minWidth: 180,
              minHeight: 180,
            }}
          >
            <div
              className="w-full h-full rounded-full blur-3xl"
              style={{
                background: blob.color,
                animation: `auth-blob-float ${blob.floatDuration} ease-in-out ${blob.floatDelay} infinite`,
              }}
            />
          </div>
        );
      })}

      {/* voile sombre + grain subtil pour la lisibilité du contenu */}
      <div className="absolute inset-0 bg-[#08080f]/60" />
      <div
        className="absolute inset-0 mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, transparent 0%, rgba(0,0,0,0.4) 100%)",
          animation: "auth-grain 6s ease-in-out infinite",
        }}
      />
    </div>
  );
}