import React, { useState } from "react";
import { Mail, User, Phone, Lock, Eye, EyeOff } from "lucide-react";

export type InscriptionProps = {
  onGoToConnexion: () => void;
  onSuccess?: () => void; // ex: rediriger vers VerifieCode une fois "inscrit"
};

export default function Inscription({
  onGoToConnexion,
  onSuccess,
}: InscriptionProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Fictif : aucune logique d'inscription pour le moment.
    onSuccess?.();
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="rounded-3xl bg-white/[0.04] backdrop-blur-2xl border border-white/10 shadow-[0_0_60px_-20px_rgba(168,85,247,0.45)] px-6 sm:px-8 py-8">
        <h1 className="text-white text-xl sm:text-2xl font-semibold tracking-wide text-center mb-1">
          INSCRIPTION
        </h1>
        <p className="text-white/40 text-xs text-center mb-6">
          Crée ton compte en quelques secondes
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {/* Email */}
          <div className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-2.5 focus-within:border-purple-400/60 transition-colors">
            <Mail className="w-4 h-4 text-purple-300 shrink-0" />
            <input
              type="email"
              placeholder="Adresse email"
              className="bg-transparent outline-none text-sm text-white placeholder:text-white/40 w-full min-w-0"
              autoComplete="email"
              required
            />
          </div>

          {/* Nom d'utilisateur */}
          <div className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-2.5 focus-within:border-purple-400/60 transition-colors">
            <User className="w-4 h-4 text-purple-300 shrink-0" />
            <input
              type="text"
              placeholder="Nom d'utilisateur"
              className="bg-transparent outline-none text-sm text-white placeholder:text-white/40 w-full min-w-0"
              autoComplete="username"
              required
            />
          </div>

          {/* Téléphone avec préfixe Sénégal */}
          <div className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 pl-3.5 pr-4 py-2.5 focus-within:border-purple-400/60 transition-colors">
            <Phone className="w-4 h-4 text-purple-300 shrink-0" />
            <div className="flex items-center gap-1.5 pr-2 border-r border-white/10 shrink-0">
              <span className="text-base leading-none" role="img" aria-label="Drapeau du Sénégal">
                🇸🇳
              </span>
              <span className="text-sm text-white/70">+221</span>
            </div>
            <input
              type="tel"
              placeholder="77 123 45 67"
              className="bg-transparent outline-none text-sm text-white placeholder:text-white/40 w-full min-w-0"
              autoComplete="tel-national"
              required
            />
          </div>

          {/* Mot de passe */}
          <div className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-2.5 focus-within:border-purple-400/60 transition-colors">
            <Lock className="w-4 h-4 text-purple-300 shrink-0" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Mot de passe"
              className="bg-transparent outline-none text-sm text-white placeholder:text-white/40 w-full min-w-0"
              autoComplete="new-password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="text-white/40 hover:text-white/70 transition-colors shrink-0"
              aria-label={
                showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"
              }
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* Confirmer mot de passe */}
          <div className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-2.5 focus-within:border-purple-400/60 transition-colors">
            <Lock className="w-4 h-4 text-purple-300 shrink-0" />
            <input
              type={showConfirm ? "text" : "password"}
              placeholder="Confirmer le mot de passe"
              className="bg-transparent outline-none text-sm text-white placeholder:text-white/40 w-full min-w-0"
              autoComplete="new-password"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirm((v) => !v)}
              className="text-white/40 hover:text-white/70 transition-colors shrink-0"
              aria-label={
                showConfirm ? "Masquer le mot de passe" : "Afficher le mot de passe"
              }
            >
              {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <button
            type="submit"
            className="mt-2 w-full rounded-full py-2.5 text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 shadow-[0_0_20px_-4px_rgba(168,85,247,0.7)] transition-all active:scale-[0.97]"
          >
            CRÉER MON COMPTE
          </button>
        </form>
      </div>

      <button
        onClick={onGoToConnexion}
        className="mt-6 w-full text-center text-xs sm:text-sm text-white/50 hover:text-white transition-colors"
      >
        Déjà un compte ?{" "}
        <span className="text-purple-300 font-medium">Connecte-toi</span>
      </button>
    </div>
  );
}