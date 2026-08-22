import React from "react";

/**
 * AnimBordureCercle
 * ---------------------------------------------------------------------------
 * Enveloppe circulaire réutilisable avec double bordure animée :
 *   - anneau extérieur qui tourne dans un sens
 *   - anneau intérieur qui tourne dans le sens inverse
 * Le contenu passé en `children` est affiché dans le cercle central fixe.
 *
 * Utilisable par n'importe quel composant qui a besoin du même effet
 * (Connexion aujourd'hui, potentiellement d'autres écrans circulaires
 * plus tard) : seule la taille et les couleurs changent via les props.
 */

export type AnimBordureCercleProps = {
  children: React.ReactNode;
  /** Classes Tailwind pour la taille globale du cercle (w/max-w/aspect). */
  sizeClassName?: string;
  /** Durée de rotation de l'anneau extérieur (ex: "9s"). */
  outerDuration?: string;
  /** Durée de rotation de l'anneau intérieur, sens inverse (ex: "7s"). */
  innerDuration?: string;
  /** Dégradé conique de l'anneau extérieur. */
  outerGradient?: string;
  /** Dégradé conique de l'anneau intérieur. */
  innerGradient?: string;
  /** Épaisseur (px) entre le bord du cercle et le début de l'anneau intérieur. */
  ringInset?: number;
  /** Épaisseur (px) de chaque anneau. */
  ringThickness?: number;
  /** Espace (px) entre le dernier anneau et le cercle de contenu. */
  contentInset?: number;
  /** Classes supplémentaires pour le cercle de contenu (fond, blur, padding...). */
  contentClassName?: string;
  className?: string;
};

const DEFAULT_OUTER_GRADIENT =
  "conic-gradient(from 0deg, transparent 0%, #a855f7 18%, transparent 36%, transparent 50%, #7c3aed 68%, transparent 86%, transparent 100%)";

const DEFAULT_INNER_GRADIENT =
  "conic-gradient(from 90deg, transparent 0%, #d946ef 12%, transparent 30%, transparent 55%, #6d28d9 74%, transparent 92%, transparent 100%)";

export default function AnimBordureCercle({
  children,
  sizeClassName = "w-[92vw] max-w-[450px] sm:w-[450px]",
  outerDuration = "9s",
  innerDuration = "7s",
  outerGradient = DEFAULT_OUTER_GRADIENT,
  innerGradient = DEFAULT_INNER_GRADIENT,
  ringInset = 7,
  ringThickness = 3,
  contentInset = 13,
  contentClassName = "bg-white/[0.04] backdrop-blur-2xl border border-white/10 shadow-[0_0_60px_-15px_rgba(168,85,247,0.5)]",
  className = "",
}: AnimBordureCercleProps) {
  return (
    <div className={`relative aspect-square ${sizeClassName} ${className}`}>
      {/* Anneau extérieur — rotation normale */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: outerGradient,
          animation: `spin ${outerDuration} linear infinite`,
        }}
      >
        <div
          className="absolute rounded-full bg-[#0b0b16]"
          style={{ inset: ringThickness }}
        />
      </div>

      {/* Anneau intérieur — rotation inversée */}
      <div
        className="absolute rounded-full"
        style={{
          inset: ringInset,
          background: innerGradient,
          animation: `spin ${innerDuration} linear infinite reverse`,
        }}
      >
        <div
          className="absolute rounded-full bg-[#0b0b16]"
          style={{ inset: ringThickness }}
        />
      </div>

      {/* Cercle de contenu, fixe */}
      <div
        className={`absolute rounded-full flex flex-col items-center justify-center overflow-y-auto no-scrollbar ${contentClassName}`}
        style={{ inset: ringInset + ringThickness + contentInset }}
      >
        {children}
      </div>

      {/* - keyframe "spin" défini explicitement (indépendant de l'utilitaire
            Tailwind, au cas où il serait purgé du build).
          - masque la scrollbar du cercle de contenu (tous navigateurs) tout
            en gardant le scroll fonctionnel si jamais le contenu dépasse. */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .no-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
          width: 0;
          height: 0;
        }
      `}</style>
    </div>
  );
}