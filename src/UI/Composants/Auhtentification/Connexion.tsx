import React, { useState } from "react";
import { User, Lock, Eye, EyeOff } from "lucide-react";
import AnimBordureCercle from "../../Animations/AnimBordureCercle";

export type ConnexionProps = {
  onGoToInscription: () => void;
  onGoToReset: () => void;
};

export default function Connexion({
  onGoToInscription,
  onGoToReset,
}: ConnexionProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Fictif : aucune logique d'authentification pour le moment.
  };

  return (
    <div className="flex flex-col items-center">
      {/* Cercle + double bordure animée (logique externalisée, réutilisable) */}
      <AnimBordureCercle contentClassName="bg-white/[0.04] backdrop-blur-2xl border border-white/10 shadow-[0_0_60px_-15px_rgba(168,85,247,0.5)] px-7 sm:px-10 py-7">
        <h1 className="text-white text-lg sm:text-xl font-semibold tracking-wide mb-4">
          CONNEXION
        </h1>

        <form
          onSubmit={handleSubmit}
          autoComplete="off"
          className="w-full flex flex-col gap-2.5"
        >
          {/* Username */}
          <div className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3.5 py-2 focus-within:border-purple-400/60 transition-colors">
            <User className="w-4 h-4 text-purple-300 shrink-0" />
            <input
              type="text"
              placeholder="Nom d'utilisateur"
              className="bg-transparent outline-none text-sm text-white placeholder:text-white/40 w-full min-w-0"
              autoComplete="off"
            />
          </div>

          {/* Password */}
          <div className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3.5 py-2 focus-within:border-purple-400/60 transition-colors">
            <Lock className="w-4 h-4 text-purple-300 shrink-0" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Mot de passe"
              className="bg-transparent outline-none text-sm text-white placeholder:text-white/40 w-full min-w-0"
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="text-white/40 hover:text-white/70 transition-colors shrink-0"
              aria-label={
                showPassword
                  ? "Masquer le mot de passe"
                  : "Afficher le mot de passe"
              }
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Remember / forgot */}
          <div className="flex items-center justify-between text-[11px] sm:text-xs text-white/60 px-1 pt-0.5">
            <label className="flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="accent-purple-500 w-3 h-3"
              />
              Se souvenir
            </label>
            <button
              type="button"
              onClick={onGoToReset}
              className="hover:text-purple-300 transition-colors"
            >
              Mot de passe oublié ?
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="mt-1 w-full rounded-full py-2 text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 shadow-[0_0_20px_-4px_rgba(168,85,247,0.7)] transition-all active:scale-[0.97]"
          >
            CONNEXION
          </button>

          {/* Divider */}
          <div className="flex items-center gap-2 my-1 text-[10px] text-white/30">
            <div className="h-px flex-1 bg-white/10" />
            ou continuer avec
            <div className="h-px flex-1 bg-white/10" />
          </div>

          {/* Social buttons (fictifs) */}
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
              aria-label="Continuer avec Apple"
            >
              <AppleIcon className="w-4 h-4 text-white" />
            </button>
            <button
              type="button"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
              aria-label="Continuer avec Google"
            >
              <GoogleIcon className="w-4 h-4" />
            </button>
          </div>
        </form>
      </AnimBordureCercle>

      {/* Lien vers inscription (hors cercle, sous la carte) */}
      <button
        onClick={onGoToInscription}
        className="mt-6 text-xs sm:text-sm text-white/50 hover:text-white transition-colors"
      >
        Pas encore de compte ?{" "}
        <span className="text-purple-300 font-medium">Inscris-toi</span>
      </button>
    </div>
  );
}

/* -------------------------- Icônes minimalistes -------------------------- */

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M16.365 1.43c0 1.14-.417 2.06-1.25 2.86-.99.95-2.09 1.5-3.28 1.4-.14-1.1.4-2.24 1.24-3.02.85-.8 2.1-1.36 3.16-1.42.02.06.02.12.13.18zM20.5 17.14c-.53 1.22-.78 1.76-1.46 2.83-.95 1.49-2.29 3.34-3.95 3.36-1.47.02-1.85-.96-3.84-.95-1.99.01-2.41.97-3.88.95-1.66-.02-2.93-1.69-3.88-3.18C1.28 16.83.5 12.86 1.94 10.16c.72-1.34 2.02-2.19 3.44-2.21 1.42-.02 2.24 1.02 3.84 1.02 1.6 0 2.32-1.02 3.88-.98 1.09.03 2.87.44 3.99 2.06-3.5 2.03-2.93 6.98.36 8.4-.05.14-.11.32-.15.49z" />
    </svg>
  );
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <path
        fill="#EA4335"
        d="M12 10.9v3.6h5.05c-.22 1.2-1.6 3.5-5.05 3.5-3.04 0-5.52-2.52-5.52-5.62s2.48-5.62 5.52-5.62c1.73 0 2.89.74 3.55 1.37l2.42-2.34C16.6 4.4 14.5 3.4 12 3.4 6.98 3.4 2.9 7.47 2.9 12.4S6.98 21.4 12 21.4c5.24 0 9.13-3.68 9.13-9.12 0-.61-.07-1.08-.15-1.38H12z"
      />
    </svg>
  );
}