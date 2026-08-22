import { useState, useCallback, useRef } from "react";
import Connexion from "../Composants/Auhtentification/Connexion";
import Inscription from "../Composants/Auhtentification/Inscription";
import VerifieCode from "../Composants/Auhtentification/VerifieCode";
import ResetPassword from "../Composants/Auhtentification/ResetPassword";
import GradientBackground from "../Animations/DegradeeBackground";
import Aide from "../../utils/Aide";
import ShinyText from "../Animations/Shinytext";


type ViewKey = "connexion" | "inscription" | "verifie" | "reset";


const TRANSITION_MS = 320;
 
export default function AuthUI() {
  const [view, setView] = useState<ViewKey>("connexion");
  const [phase, setPhase] = useState<"idle" | "out" | "in">("idle");
  const [sharedEmail, setSharedEmail] = useState("");
  const pendingView = useRef<ViewKey | null>(null);
 
  const switchTo = useCallback(
    (next: ViewKey) => {
      if (next === view || phase !== "idle") return;
      pendingView.current = next;
      setPhase("out");
 
      window.setTimeout(() => {
        setView(pendingView.current as ViewKey);
        setPhase("in");
 
        // force le navigateur à peindre l'état "in" avant de revenir à idle
        requestAnimationFrame(() => {
          requestAnimationFrame(() => setPhase("idle"));
        });
      }, TRANSITION_MS);
    },
    [view, phase]
  );
 
  const transitionClasses =
    phase === "out"
      ? "opacity-0 translate-y-3 scale-[0.97]"
      : phase === "in"
      ? "opacity-0 -translate-y-3 scale-[0.97]"
      : "opacity-100 translate-y-0 scale-100";
 
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden px-4 py-10 sm:py-16">
      {/* Fond animé réutilisable — réagit au changement d'écran */}
      <GradientBackground activeKey={view} />
 
      {/* LOGO — en haut à droite */}
      <div className="absolute top-5 right-6 z-20 text-white/80 lg:text-xl sm:text-base font-bold tracking-[0.2em] select-none">
        LOGO
      </div>
 
      {/* Aide — en bas à gauche, cachée sur très petit écran pour ne pas
          gêner le formulaire (visible dès sm) */}
      <div className="hidden sm:block absolute bottom-6 left-6 z-20">
        <Aide />
      </div>
 
      {/* POWERED BY — en bas à droite, animé via le hook ShinyText existant */}
      <div className="absolute bottom-6 right-6 z-20">
        <ShinyText
          text="POWERED BY "
          speed={1.2}
          className="lg:text-lg sm:text-xs tracking-[0.15em] font-medium"
        />
      </div>
 
      {/* Contenu au premier plan */}
      <div className="relative z-10 w-full flex flex-col items-center">
        <div
          className={`w-full transition-all ease-out duration-[${TRANSITION_MS}ms] ${transitionClasses}`}
          style={{ transitionDuration: `${TRANSITION_MS}ms` }}
        >
          {view === "connexion" && (
            <Connexion
              onGoToInscription={() => switchTo("inscription")}
              onGoToReset={() => switchTo("reset")}
            />
          )}
 
          {view === "inscription" && (
            <Inscription
              onGoToConnexion={() => switchTo("connexion")}
              onSuccess={() => switchTo("verifie")}
            />
          )}
 
          {view === "verifie" && (
            <VerifieCode onGoToConnexion={() => switchTo("connexion")} />
          )}
 
          {view === "reset" && (
            <ResetPassword
              defaultEmail={sharedEmail}
              onGoToConnexion={() => switchTo("connexion")}
              onSubmitted={(email) => setSharedEmail(email)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
 