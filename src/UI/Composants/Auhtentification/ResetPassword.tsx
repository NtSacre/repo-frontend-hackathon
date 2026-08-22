import React, { useState } from "react";
import { Mail } from "lucide-react";

export type ResetPasswordProps = {
  /** Email pré-rempli, ex: repris depuis l'écran Connexion */
  defaultEmail?: string;
  onGoToConnexion: () => void;
  /** Appelé après "envoi" du lien de réinitialisation (fictif) */
  onSubmitted?: (email: string) => void;
};

export default function ResetPassword({
  defaultEmail = "",
  onGoToConnexion,
  onSubmitted,
}: ResetPasswordProps) {
  const [email, setEmail] = useState(defaultEmail);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Fictif : aucun envoi réel pour le moment.
    setSent(true);
    onSubmitted?.(email);
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="rounded-3xl bg-white/[0.04] backdrop-blur-2xl border border-white/10 shadow-[0_0_60px_-20px_rgba(168,85,247,0.45)] px-6 sm:px-8 py-8">
        <h1 className="text-white text-xl sm:text-2xl font-semibold tracking-wide text-center mb-1">
          MOT DE PASSE OUBLIÉ
        </h1>
        <p className="text-white/40 text-xs text-center mb-6">
          Entre ton email, on t'envoie un lien de réinitialisation
        </p>

        {sent ? (
          <div className="text-center text-sm text-white/70 py-4">
            Un lien de réinitialisation a été envoyé à{" "}
            <span className="text-purple-300 font-medium">{email}</span>.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-2.5 focus-within:border-purple-400/60 transition-colors">
              <Mail className="w-4 h-4 text-purple-300 shrink-0" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Adresse email"
                className="bg-transparent outline-none text-sm text-white placeholder:text-white/40 w-full min-w-0"
                autoComplete="email"
                required
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-full py-2.5 text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 shadow-[0_0_20px_-4px_rgba(168,85,247,0.7)] transition-all active:scale-[0.97]"
            >
              ENVOYER LE LIEN
            </button>
          </form>
        )}
      </div>

      <button
        onClick={onGoToConnexion}
        className="mt-6 w-full text-center text-xs sm:text-sm text-white/50 hover:text-white transition-colors"
      >
        Retour à la <span className="text-purple-300 font-medium">connexion</span>
      </button>
    </div>
  );
}