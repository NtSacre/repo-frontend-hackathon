import React, { useState, useEffect } from 'react';
import { 
  Home, 
  CloudRain, 
  CloudSun, 
  AlertTriangle, 
  MapPin, 
  Navigation, 
  FilePlus, 
  BookOpen, 
  History, 
  Volume2, 
  VolumeX, 
  ShieldAlert, 
  Droplets, 
  Crosshair, 
  Camera, 
  CheckCircle2, 
  HeartPulse, 
  Activity, 
  Bell, 
  User, 
  Settings, 
  HelpCircle, 
  LogOut, 
  Globe, 
  ChevronRight, 
  ArrowLeft, 
  Search, 
  Phone, 
  Shield, 
  Info, 
  Sparkles, 
  Wind, 
  Thermometer, 
  Eye, 
  EyeOff, 
  Lock, 
  X, 
  Plus, 
  Compass,
  Zap,
  Building,
  Check,
  Smartphone,
  ChevronDown,
  Bug,
  Stethoscope,
  Building2,
  PhoneCall,
  AlertOctagon,
  Clock,
  Mic,
  Play,
  Square,
  Trash2,
  Radio,
  RotateCcw
} from 'lucide-react';

// Types definition for NDEY NDox Application
export type CitizenScreen = 
  | 'splash' 
  | 'onboarding' 
  | 'auth' 
  | 'home' 
  | 'weather' 
  | 'zones' 
  | 'risk-detail'
  | 'routes' 
  | 'report' 
  | 'info' 
  | 'history' 
  | 'notifications' 
  | 'profile';

export type Language = 'fr' | 'wo';

export interface UserReport {
  id: string;
  waterLevel: string;
  situation: string;
  location: string;
  date: string;
  status: 'traite' | 'en_cours' | 'a_verifier';
  photoUrl?: string;
}

export interface RiskZoneDetail {
  id: string;
  name: string;
  commune: string;
  level: 'danger' | 'vigilance' | 'faible';
  levelLabel: string;
  updatedAgo: string;
  waterDepth: string;
  description: string;
  recommendations: string[];
  emergencyPhone: string;
  audioFr: string;
  audioWo: string;
}

export const CitoyentUI: React.FC = () => {
  // Navigation & Screen state (Démarrage par défaut sur l'inscription)
  const [currentScreen, setCurrentScreen] = useState<CitizenScreen>('auth');
  const [activeTab, setActiveTab] = useState<'home' | 'zones' | 'report' | 'info' | 'profile'>('home');
  
  // Risk Zone Modal Detail State
  const [selectedRiskZoneModal, setSelectedRiskZoneModal] = useState<RiskZoneDetail | null>(null);

  // App state
  const [language, setLanguage] = useState<Language>('fr');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioText, setAudioText] = useState<string>('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userZone, setUserZone] = useState('Ouakam');
  const [userName, setUserName] = useState('Amadou Sow');
  const [userPhone, setUserPhone] = useState('77 123 45 67');
  
  // Onboarding slide index
  const [onboardingSlide, setOnboardingSlide] = useState(0);

  // Auth form tabs & OTP states (Inscription par défaut)
  const [authMode, setAuthMode] = useState<'login' | 'signup' | 'forgot'>('signup');
  const [otpAuthMode, setOtpAuthMode] = useState<'otp' | 'signup'>('signup');
  const [otpStep, setOtpStep] = useState<'phone' | 'verify'>('phone');
  const [otpPhone, setOtpPhone] = useState('77 123 45 67');
  const [otpCodeInput, setOtpCodeInput] = useState('');
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [generatedOtpCode, setGeneratedOtpCode] = useState<string | null>(null);

  // Helper pour le Taux de Risque dynamique selon le quartier sélectionné
  const getZoneRiskPercentage = (zone: string): number => {
    const z = (zone || '').toLowerCase();
    if (z.includes('keur massar') || z.includes('yeumbeul') || z.includes('thiaroye')) return 95;
    if (z.includes('grand yoff') || z.includes('pikine') || z.includes('guinaw')) return 92;
    if (z.includes('parcelles') || z.includes('gédiawaye') || z.includes('cambérène')) return 85;
    if (z.includes('ouakam')) return 78;
    if (z.includes('médina') || z.includes('fass') || z.includes('colobane') || z.includes('niary')) return 68;
    if (z.includes('sacré') || z.includes('mermoz') || z.includes('dieuppeul')) return 45;
    if (z.includes('almadies') || z.includes('ngor') || z.includes('point e') || z.includes('fann')) return 22;
    return 65;
  };

  // État de la Modale de Détails du Risque au clic direct sur la carte
  const [showRiskDetailModal, setShowRiskDetailModal] = useState(false);

  // Voice Recording states
  const [isRecordingAudio, setIsRecordingAudio] = useState(false);
  const [audioRecordTime, setAudioRecordTime] = useState(0);
  const [hasRecordedAudio, setHasRecordedAudio] = useState(false);
  const [isPlayingRecordPreview, setIsPlayingRecordPreview] = useState(false);
  
  // Reporting wizard state
  const [reportStep, setReportStep] = useState(1);
  const [reportWaterLevel, setReportWaterLevel] = useState<string>('');
  const [reportSituation, setReportSituation] = useState<string>('');
  const [reportPhoto, setReportPhoto] = useState<string | null>(null);
  const [isSubmittingReport, setIsSubmittingReport] = useState(false);
  const [reportSuccess, setReportSuccess] = useState(false);
  
  // Reports history state
  const [reportsHistory, setReportsHistory] = useState<UserReport[]>([
    {
      id: 'rep-101',
      waterLevel: 'Inondation importante',
      situation: 'Route impraticable véhicules',
      location: 'Ouakam, Rue Comico',
      date: '23 août 2026 — 08:30',
      status: 'en_cours',
      photoUrl: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'rep-102',
      waterLevel: 'Eau stagnante',
      situation: 'Passage piéton difficile',
      location: 'Mermoz, Sacré-Cœur 3',
      date: '21 août 2026 — 14:15',
      status: 'traite',
      photoUrl: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'rep-103',
      waterLevel: 'Risque effondrement mural',
      situation: 'Habitations & cour inondées',
      location: 'Grand Yoff, Arafat',
      date: '19 août 2026 — 19:40',
      status: 'a_verifier',
      photoUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=400&q=80'
    }
  ]);
  const [selectedReportDetail, setSelectedReportDetail] = useState<UserReport | null>(null);

  // View mode frame
  const [isMobileFrame, setIsMobileFrame] = useState(true);

  // Speech synthesis audio reader function
  const playAudioRead = (textFr: string, textWo?: string) => {
    const textToSpeak = language === 'wo' && textWo ? textWo : textFr;
    
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      if (isPlayingAudio && audioText === textToSpeak) {
        setIsPlayingAudio(false);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = language === 'wo' ? 'wo-SN' : 'fr-FR';
      utterance.rate = 0.9; // Slightly slower for accessibility
      
      utterance.onstart = () => {
        setIsPlayingAudio(true);
        setAudioText(textToSpeak);
      };
      
      utterance.onend = () => {
        setIsPlayingAudio(false);
        setAudioText('');
      };

      utterance.onerror = () => {
        setIsPlayingAudio(false);
        setAudioText('');
      };

      window.speechSynthesis.speak(utterance);
    } else {
      alert(`Lecture vocale : "${textToSpeak}"`);
    }
  };

  // Synchronize Tab with current screen
  const navigateToTab = (tab: 'home' | 'zones' | 'report' | 'info' | 'profile') => {
    setActiveTab(tab);
    switch (tab) {
      case 'home':
        setCurrentScreen('home');
        break;
      case 'zones':
        setCurrentScreen('zones');
        break;
      case 'report':
        setReportStep(1);
        setReportSuccess(false);
        setCurrentScreen('report');
        break;
      case 'info':
        setCurrentScreen('info');
        break;
      case 'profile':
        setCurrentScreen('profile');
        break;
    }
  };

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F7FC] text-[#17121F] font-sans antialiased flex flex-col items-center justify-center p-0 sm:p-4">
      {/* Top Bar Switcher for Demo / Responsive View */}
      <header className="w-full max-w-md sm:max-w-xl mb-2 px-4 py-2 hidden sm:flex items-center justify-between bg-white rounded-2xl border border-purple-100 shadow-xs text-xs">
        <div className="flex items-center space-x-2 font-bold text-[#6C2BD9]">
          <Smartphone className="w-4 h-4" />
          <span></span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => setIsMobileFrame(!isMobileFrame)}
            className="px-2.5 py-1 rounded-lg bg-purple-50 text-[#6C2BD9] hover:bg-purple-100 font-semibold transition-colors cursor-pointer"
          >
            {isMobileFrame ? 'Plein écran' : 'Vue Simulateur Smartphone'}
          </button>
        </div>
      </header>

      {/* Main PWA Mobile Frame */}
      <div 
        className={`w-full ${
          isMobileFrame 
            ? 'max-w-md h-[92vh] max-h-[860px] rounded-[36px] shadow-2xl border-[6px] border-slate-900 bg-[#F8F7FC]' 
            : 'max-w-2xl min-h-screen sm:min-h-[800px] rounded-3xl bg-[#F8F7FC] shadow-xl border border-purple-100'
        } relative flex flex-col overflow-hidden transition-all duration-300`}
      >
        {/* Dynamic Voice Bar Indicator when Audio is Playing */}
        {isPlayingAudio && (
          <div className="bg-gradient-to-r from-[#6C2BD9] to-[#8B5CF6] text-white px-4 py-2 text-xs font-bold flex items-center justify-between shadow-md animate-in slide-in-from-top duration-200 z-50">
            <div className="flex items-center space-x-2 truncate">
              <Volume2 className="w-4 h-4 animate-pulse shrink-0" />
              <span className="truncate">Lecture vocale en cours...</span>
            </div>
            <button
              type="button"
              onClick={() => {
                if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                setIsPlayingAudio(false);
              }}
              className="p-1 rounded-full hover:bg-white/20 text-white cursor-pointer shrink-0"
            >
              <VolumeX className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Top App Header (Visible except on Splash & Onboarding) */}
        {currentScreen !== 'splash' && currentScreen !== 'onboarding' && currentScreen !== 'auth' && (
          <div className="bg-white px-4 py-3 border-b border-purple-100/80 flex items-center justify-between shrink-0 shadow-2xs z-30">
            <div className="flex items-center space-x-2.5">
              <div 
                onClick={() => setCurrentScreen('splash')}
                className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#6C2BD9] to-[#8B5CF6] text-white flex items-center justify-center shadow-md cursor-pointer hover:scale-105 transition-transform"
              >
                <Droplets className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-extrabold text-slate-900 text-base tracking-tight leading-none flex items-center gap-1">
                  <span>Sunu Gox</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </h1>
                <p className="text-[10px] font-bold text-[#6C2BD9] uppercase tracking-wider mt-0.5">
                  {userZone} • Dakar
                </p>
              </div>
            </div>

            {/* Language Switcher & Quick Audio Read */}
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => setLanguage(language === 'fr' ? 'wo' : 'fr')}
                className="px-2.5 py-1 rounded-xl bg-purple-50 text-[#6C2BD9] hover:bg-purple-100 text-xs font-black transition-colors cursor-pointer border border-purple-200/60 flex items-center space-x-1"
                title="Changer la langue (Français / Wolof)"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{language === 'fr' ? 'FR 🇫🇷' : 'WO 🇸🇳'}</span>
              </button>

              <button
                type="button"
                onClick={() => setCurrentScreen('notifications')}
                className="relative p-2 rounded-xl bg-slate-100 text-slate-700 hover:text-[#6C2BD9] hover:bg-purple-50 transition-colors cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 animate-ping" />
              </button>
            </div>
          </div>
        )}

        {/* SCREEN SCROLLABLE BODY AREA */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-5 relative">
          
          {/* ======================================================== */}
          {/* ÉCRAN 1 — SPLASH SCREEN                                  */}
          {/* ======================================================== */}
          {currentScreen === 'splash' && (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-between bg-gradient-to-b from-[#6C2BD9] via-[#6C2BD9] to-[#4C1D95] text-white p-6 text-center animate-in fade-in duration-300">
              <div className="w-full flex justify-end">
                <button
                  type="button"
                  onClick={() => setCurrentScreen('home')}
                  className="px-3 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs font-bold backdrop-blur-md transition-colors cursor-pointer"
                >
                  Accès direct →
                </button>
              </div>

              <div className="flex flex-col items-center my-auto space-y-6">
                {/* Logo Emblem: Water drop + House + Shield */}
                <div className="relative">
                  <div className="w-28 h-28 rounded-3xl bg-white text-[#6C2BD9] flex items-center justify-center shadow-2xl ring-4 ring-purple-300/40 animate-bounce">
                    <div className="relative flex items-center justify-center">
                      <Shield className="w-16 h-16 text-[#6C2BD9]" />
                      <Droplets className="w-8 h-8 text-[#38BDF8] absolute bottom-1 fill-[#38BDF8]" />
                      <Home className="w-6 h-6 text-amber-500 absolute top-2" />
                    </div>
                  </div>
                  <span className="absolute -bottom-2 -right-2 px-2.5 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-black shadow-lg">
                    SÉNÉGAL
                  </span>
                </div>

                <div>
                  <h1 className="text-3xl font-black tracking-tight text-white">NDEY NDox</h1>
                  <p className="text-purple-200 text-xs font-semibold mt-1">
                    Prévention des inondations & Santé citoyenne
                  </p>
                </div>
              </div>

              <div className="w-full space-y-3">
                <button
                  type="button"
                  onClick={() => setCurrentScreen('onboarding')}
                  className="w-full py-4 rounded-2xl bg-white text-[#6C2BD9] hover:bg-purple-50 font-black text-sm shadow-xl transition-all cursor-pointer flex items-center justify-center space-x-2"
                >
                  <span>DÉCOUVRIR L'APPLICATION</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentScreen('auth')}
                  className="w-full py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition-all cursor-pointer"
                >
                  Se connecter / S'inscrire
                </button>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* ÉCRAN 2 — ONBOARDING                                     */}
          {/* ======================================================== */}
          {currentScreen === 'onboarding' && (
            <div className="h-full flex flex-col justify-between p-2 text-center animate-in fade-in duration-200">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-[#6C2BD9] bg-purple-100 px-3 py-1 rounded-full">
                  Étape {onboardingSlide + 1} / 3
                </span>
                <button
                  type="button"
                  onClick={() => setCurrentScreen('home')}
                  className="text-xs font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  Passer ✕
                </button>
              </div>

              {/* Onboarding Slides Content */}
              <div className="my-auto py-6 space-y-6">
                {onboardingSlide === 0 && (
                  <div className="space-y-5 animate-in zoom-in-95 duration-200">
                    <div className="w-44 h-44 mx-auto rounded-3xl bg-red-100 border-2 border-red-200 flex flex-col items-center justify-center p-4 text-red-600 shadow-inner">
                      <ShieldAlert className="w-20 h-20 animate-pulse" />
                      <span className="text-xs font-black uppercase mt-2">Zone Dangereuse</span>
                    </div>
                    <h2 className="text-2xl font-black text-slate-900 leading-tight">
                      Évitez les zones dangereuses
                    </h2>
                    <p className="text-xs text-slate-600 font-semibold max-w-xs mx-auto leading-relaxed">
                      Visualisez en direct les routes inondées et suivez les itinéraires sécurisés recommandés.
                    </p>
                  </div>
                )}

                {onboardingSlide === 1 && (
                  <div className="space-y-5 animate-in zoom-in-95 duration-200">
                    <div className="w-44 h-44 mx-auto rounded-3xl bg-purple-100 border-2 border-purple-200 flex flex-col items-center justify-center p-4 text-[#6C2BD9] shadow-inner">
                      <MapPin className="w-20 h-20 animate-bounce" />
                      <span className="text-xs font-black uppercase mt-2">Alerter la communauté</span>
                    </div>
                    <h2 className="text-2xl font-black text-slate-900 leading-tight">
                      Signalez une inondation
                    </h2>
                    <p className="text-xs text-slate-600 font-semibold max-w-xs mx-auto leading-relaxed">
                      En 2 clics seulement, envoyez une alerte photo géolocalisée pour informer vos voisins et les secours.
                    </p>
                  </div>
                )}

                {onboardingSlide === 2 && (
                  <div className="space-y-5 animate-in zoom-in-95 duration-200">
                    <div className="w-44 h-44 mx-auto rounded-3xl bg-emerald-100 border-2 border-emerald-200 flex flex-col items-center justify-center p-4 text-emerald-600 shadow-inner">
                      <HeartPulse className="w-20 h-20 animate-pulse" />
                      <span className="text-xs font-black uppercase mt-2">Santé & Moustiques</span>
                    </div>
                    <h2 className="text-2xl font-black text-slate-900 leading-tight">
                      Protégez votre santé
                    </h2>
                    <p className="text-xs text-slate-600 font-semibold max-w-xs mx-auto leading-relaxed">
                      Recevez des conseils vifs contre le paludisme, les eaux stagnantes et localisez les centres de santé.
                    </p>
                  </div>
                )}
              </div>

              {/* Dots & Actions */}
              <div className="space-y-4">
                <div className="flex justify-center space-x-2">
                  {[0, 1, 2].map((idx) => (
                    <div 
                      key={idx}
                      className={`h-2.5 rounded-full transition-all ${
                        onboardingSlide === idx ? 'w-8 bg-[#6C2BD9]' : 'w-2.5 bg-slate-200'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (onboardingSlide < 2) {
                      setOnboardingSlide(onboardingSlide + 1);
                    } else {
                      setCurrentScreen('home');
                    }
                  }}
                  className="w-full py-4 rounded-2xl bg-[#6C2BD9] hover:bg-[#5b21b6] text-white font-black text-sm shadow-xl transition-all cursor-pointer flex items-center justify-center space-x-2"
                >
                  <span>{onboardingSlide === 2 ? 'COMMENCER L’AVENTURE' : 'SUIVANT'}</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* ÉCRAN 3 — AUTHENTIFICATION OTP & INSCRIPTION              */}
          {/* ======================================================== */}
          {currentScreen === 'auth' && (
            <div className="space-y-6 animate-in fade-in duration-200 py-4 max-w-md mx-auto">
              {/* BRAND HEADER SUNU GOX D'ÉLITE */}
              <div className="text-center space-y-3">
                {/* LOGO SUPER STYLÉ & EMBLEME 3D RECONNAISSABLE SUNU GOX */}
                <div className="relative mx-auto w-20 h-20 flex items-center justify-center">
                  {/* Glowing background halo */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#6C2BD9] via-indigo-600 to-sky-400 blur-md opacity-70 animate-pulse"></div>
                  
                  {/* Main 3D Card Container */}
                  <div className="relative w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#5b21b6] via-[#6C2BD9] to-indigo-500 p-0.5 shadow-2xl shadow-purple-600/50 transform hover:scale-105 transition-all duration-300">
                    <div className="w-full h-full rounded-[22px] bg-slate-950/20 backdrop-blur-md flex items-center justify-center relative overflow-hidden border border-white/30">
                      {/* Water Wave accent gradient */}
                      <div className="absolute -bottom-2 inset-x-0 h-7 bg-sky-400/30 rounded-b-2xl blur-xs"></div>
                      
                      {/* Floating Emblem (Shield + Droplet + Home) */}
                      <div className="relative z-10 flex items-center justify-center p-2 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/30 shadow-inner">
                        <Shield className="w-9 h-9 text-white drop-shadow-md" />
                        <Droplets className="w-5 h-5 text-sky-300 absolute bottom-1 right-1 fill-sky-300 drop-shadow-sm" />
                        <Home className="w-4 h-4 text-amber-300 absolute top-1 left-1 drop-shadow-sm" />
                      </div>
                      
                      {/* Senegal Status Dot Badge */}
                      <div className="absolute top-1.5 right-1.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white shadow-xs"></div>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight">Sunu Gox</h2>
                  <p className="text-xs font-extrabold text-slate-500 max-w-xs mx-auto mt-0.5">
                    Plateforme citoyenne de prévention & d'alerte inondation à Dakar
                  </p>
                </div>
              </div>

              <div className="bg-white p-6 sm:p-7 rounded-[32px] border border-purple-100 shadow-xl space-y-5">
                {/* Tabs Switcher */}
                <div className="flex bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200/60">
                  <button
                    type="button"
                    onClick={() => {
                      setOtpAuthMode('otp');
                      setOtpStep('phone');
                    }}
                    className={`flex-1 py-3 rounded-xl text-xs font-black transition-all cursor-pointer ${
                      otpAuthMode === 'otp' ? 'bg-[#6C2BD9] text-white shadow-md' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Connexion par SMS OTP
                  </button>
                  <button
                    type="button"
                    onClick={() => setOtpAuthMode('signup')}
                    className={`flex-1 py-3 rounded-xl text-xs font-black transition-all cursor-pointer ${
                      otpAuthMode === 'signup' ? 'bg-[#6C2BD9] text-white shadow-md' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Créer un compte
                  </button>
                </div>

                {/* MODE 1 : CONNEXION PAR SMS OTP */}
                {otpAuthMode === 'otp' && (
                  <div className="space-y-4 pt-1">
                    {otpStep === 'phone' && (
                      <form 
                        onSubmit={(e) => {
                          e.preventDefault();
                          setIsSendingOtp(true);
                          setTimeout(() => {
                            setIsSendingOtp(false);
                            setGeneratedOtpCode('8420');
                            setOtpStep('verify');
                          }, 600);
                        }}
                        className="space-y-4"
                      >
                        <div>
                          <label htmlFor="phone-input" className="block text-xs font-black text-slate-800 mb-1.5">
                            Numéro de téléphone mobile (Sénégal)
                          </label>
                          <div className="flex rounded-2xl bg-slate-50 border-2 border-slate-200 focus-within:border-[#6C2BD9] focus-within:ring-4 focus-within:ring-purple-500/10 overflow-hidden transition-all">
                            <div className="bg-purple-50 border-r-2 border-slate-200 px-3.5 flex items-center space-x-1 shrink-0 text-xs font-black text-[#6C2BD9]">
                              <span className="text-base">🇸🇳</span>
                              <span>+221</span>
                            </div>
                            <input
                              id="phone-input"
                              type="tel"
                              value={otpPhone}
                              onChange={(e) => setOtpPhone(e.target.value)}
                              placeholder="77 123 45 67"
                              className="w-full px-4 py-3.5 bg-transparent text-sm font-black text-slate-900 focus:outline-none"
                              required
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          disabled={isSendingOtp}
                          className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#6C2BD9] via-purple-600 to-indigo-600 hover:opacity-95 text-white font-black text-xs tracking-wider uppercase shadow-xl shadow-purple-600/25 transition-all cursor-pointer flex items-center justify-center space-x-2"
                        >
                          <Smartphone className="w-4 h-4" />
                          <span>{isSendingOtp ? 'ENVOI DU SMS EN COURS...' : 'RECEVOIR MON CODE PAR SMS'}</span>
                        </button>
                      </form>
                    )}

                    {otpStep === 'verify' && (
                      <form 
                        onSubmit={(e) => {
                          e.preventDefault();
                          setIsVerifyingOtp(true);
                          setTimeout(() => {
                            setIsVerifyingOtp(false);
                            setIsLoggedIn(true);
                            setCurrentScreen('home');
                          }, 500);
                        }}
                        className="space-y-4 animate-in fade-in duration-200"
                      >
                        <div className="p-4 rounded-2xl bg-purple-50/90 border border-purple-200 text-center space-y-1.5">
                          <span className="text-xs font-black text-slate-900 block">
                            Code de sécurité envoyé au +221 {otpPhone}
                          </span>
                          <span className="text-xs font-bold text-purple-700 block">
                           Code SMS démo : <strong className="text-purple-900 bg-purple-200 px-2.5 py-0.5 rounded-md font-mono text-sm">8420</strong>
                          </span>
                        </div>

                        <div>
                          <label htmlFor="otp-input" className="block text-xs font-black text-slate-800 mb-1.5 text-center">
                            Saisissez le code SMS à 4 chiffres
                          </label>
                          <input
                            id="otp-input"
                            type="text"
                            maxLength={4}
                            value={otpCodeInput}
                            onChange={(e) => setOtpCodeInput(e.target.value)}
                            placeholder=""
                            className="w-full text-center tracking-widest text-2xl font-black font-mono py-4 rounded-2xl bg-slate-50 border-2 border-purple-200 text-[#6C2BD9] focus:outline-none focus:border-[#6C2BD9] focus:ring-4 focus:ring-purple-500/10 transition-all"
                            required
                          />
                        </div>

                        <div className="flex items-center space-x-2 pt-1">
                          <button
                            type="button"
                            onClick={() => setOtpStep('phone')}
                            className="w-1/3 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs cursor-pointer transition-colors"
                          >
                            Modifier n°
                          </button>
                          <button
                            type="submit"
                            disabled={isVerifyingOtp}
                            className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-[#6C2BD9] via-purple-600 to-indigo-600 hover:opacity-95 text-white font-black text-xs uppercase tracking-wider shadow-xl shadow-purple-600/25 transition-all cursor-pointer flex items-center justify-center space-x-2"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>{isVerifyingOtp ? 'VÉRIFICATION...' : 'VALIDER ET ACCÉDER'}</span>
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                )}

                {/* MODE 2 : INSCRIPTION RAPIDE */}
                {otpAuthMode === 'signup' && (
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      setGeneratedOtpCode('8420');
                      setOtpAuthMode('otp');
                      setOtpStep('verify');
                    }}
                    className="space-y-4 pt-1"
                  >
                    <div>
                      <label htmlFor="name-signup" className="block text-xs font-black text-slate-800 mb-1.5">Prénom & Nom</label>
                      <input
                        id="name-signup"
                        type="text"
                        defaultValue="Amadou Sow"
                        placeholder="Amadou Sow"
                        className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border-2 border-slate-200 text-sm font-bold text-slate-900 focus:outline-none focus:border-[#6C2BD9] focus:ring-4 focus:ring-purple-500/10 transition-all"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="phone-signup" className="block text-xs font-black text-slate-800 mb-1.5">Numéro de Téléphone mobile (Sénégal)</label>
                      <div className="flex rounded-2xl bg-slate-50 border-2 border-slate-200 focus-within:border-[#6C2BD9] focus-within:ring-4 focus-within:ring-purple-500/10 overflow-hidden transition-all">
                        <div className="bg-purple-50 border-r-2 border-slate-200 px-3.5 flex items-center space-x-1 shrink-0 text-xs font-black text-[#6C2BD9]">
                          <span className="text-base">🇸🇳</span>
                          <span>+221</span>
                        </div>
                        <input
                          id="phone-signup"
                          type="tel"
                          defaultValue="77 123 45 67"
                          placeholder="77 123 45 67"
                          className="w-full px-4 py-3.5 bg-transparent text-sm font-bold text-slate-900 focus:outline-none"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="zone-signup" className="block text-xs font-black text-slate-800 mb-1.5">Quartier de Dakar</label>
                      <input
                        id="zone-signup"
                        type="text"
                        defaultValue="Ouakam"
                        placeholder="Ouakam"
                        className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border-2 border-slate-200 text-sm font-bold text-slate-900 focus:outline-none focus:border-[#6C2BD9] focus:ring-4 focus:ring-purple-500/10 transition-all"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#6C2BD9] via-purple-600 to-indigo-600 hover:opacity-95 text-white font-black text-xs tracking-wider uppercase shadow-xl shadow-purple-600/25 transition-all cursor-pointer mt-2 flex items-center justify-center space-x-2"
                    >
                      <Smartphone className="w-4 h-4" />
                      <span>CRÉER ET ENVOYER LE SMS OTP</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* ÉCRAN 4 — ACCUEIL CITOYEN (HOME DASHBOARD COLORÉ)        */}
          {currentScreen === 'home' && (
            <div className="space-y-4 animate-in fade-in duration-200 pb-16">
              {/* Header Banner - Sunu Gox */}
            

              {/* SÉLECTEUR DE QUARTIER INLINE COMPACT (SANS DÉBORDEMENT) */}
              <div className="flex items-center space-x-2 py-1 px-1 min-w-0">
                <div className="p-2 rounded-xl bg-purple-100 text-[#6C2BD9] shrink-0 shadow-xs">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="relative flex-1 min-w-0">
                  <select
                    id="quartier-select"
                    value={userZone}
                    onChange={(e) => {
                      const newZone = e.target.value;
                      setUserZone(newZone);
                    }}
                    className="w-full truncate pl-3 pr-8 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-xs font-black text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#6C2BD9] cursor-pointer appearance-none shadow-xs transition-colors"
                  >
                    <option value="Ouakam">Ouakam</option>
                    <option value="Ouakam Comico">Ouakam Comico</option>
                    <option value="Ouakam Mamelles">Ouakam Mamelles</option>
                    <option value="Ouakam Cité Avion">Ouakam Cité Avion</option>
                    <option value="Grand Yoff">Grand Yoff</option>
                    <option value="Grand Yoff Arafat">Grand Yoff Arafat</option>
                    <option value="Mermoz">Mermoz</option>
                    <option value="Sacré-Cœur 1">Sacré-Cœur 1</option>
                    <option value="Sacré-Cœur 2">Sacré-Cœur 2</option>
                    <option value="Sacré-Cœur 3">Sacré-Cœur 3</option>
                    <option value="Parcelles Assainies">Parcelles Assainies</option>
                    <option value="Yoff">Yoff</option>
                    <option value="Yoff Tonghor">Yoff Tonghor</option>
                    <option value="Yoff BCEAO">Yoff BCEAO</option>
                    <option value="Ngor">Ngor</option>
                    <option value="Les Almadies">Les Almadies</option>
                    <option value="Keur Massar">Keur Massar</option>
                    <option value="Guédiawaye">Guédiawaye</option>
                    <option value="Golf Sud">Golf Sud</option>
                    <option value="Pikine">Pikine</option>
                    <option value="Guinaw Rails">Guinaw Rails</option>
                    <option value="Thiaroye Gare">Thiaroye Gare</option>
                    <option value="Thiaroye sur Mer">Thiaroye sur Mer</option>
                    <option value="Yeumbeul Nord">Yeumbeul Nord</option>
                    <option value="Yeumbeul Sud">Yeumbeul Sud</option>
                    <option value="Médina">Médina</option>
                    <option value="Dakar-Plateau">Dakar-Plateau</option>
                    <option value="Sandaga">Sandaga</option>
                    <option value="Rebeuss">Rebeuss</option>
                    <option value="Point E">Point E</option>
                    <option value="Fann Résidence">Fann Résidence</option>
                    <option value="Fann Hock">Fann Hock</option>
                    <option value="Hann Maristes">Hann Maristes</option>
                    <option value="Hann Yarakh">Hann Yarakh</option>
                    <option value="Cambérène">Cambérène</option>
                    <option value="HLM">HLM</option>
                    <option value="HLM Grand Yoff">HLM Grand Yoff</option>
                    <option value="Castors">Castors</option>
                    <option value="Dieuppeul">Dieuppeul</option>
                    <option value="Derklé">Derklé</option>
                    <option value="Biscuiterie">Biscuiterie</option>
                    <option value="Niary Tally">Niary Tally</option>
                    <option value="Bopp">Bopp</option>
                    <option value="Gueule Tapée">Gueule Tapée</option>
                    <option value="Fass">Fass</option>
                    <option value="Colobane">Colobane</option>
                    <option value="Rufisque">Rufisque</option>
                    <option value="Bargny">Bargny</option>
                    <option value="Sangalkam">Sangalkam</option>
                    <option value="Malika">Malika</option>
                    <option value="Diamniadio">Diamniadio</option>
                    <option value="Bambilor">Bambilor</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2.5 top-3 pointer-events-none" />
                </div>
              </div>

              {/* CARD DE TAUX DE RISQUE ÉLEVÉ DU QUARTIER SÉLECTIONNÉ (DYNAMIQUE SELON USERZONE & CLIQUABLE) */}
              {(() => {
                const currentRiskPct = getZoneRiskPercentage(userZone);
                const isHigh = currentRiskPct >= 80;
                const isMedium = currentRiskPct >= 50 && currentRiskPct < 80;
                const levelLabel = isHigh ? 'DANGER ÉLEVÉ' : (isMedium ? 'VIGILANCE' : 'RISQUE FAIBLE');
                const cardBg = isHigh ? 'bg-rose-50/90 hover:bg-rose-100/90 border-rose-200/90' : (isMedium ? 'bg-amber-50/90 hover:bg-amber-100/90 border-amber-200/90' : 'bg-emerald-50/90 hover:bg-emerald-100/90 border-emerald-200/90');
                const badgeBg = isHigh ? 'bg-rose-600' : (isMedium ? 'bg-amber-500' : 'bg-emerald-600');
                const iconBg = isHigh ? 'bg-rose-600' : (isMedium ? 'bg-amber-500' : 'bg-emerald-600');
                const textColor = isHigh ? 'text-rose-700' : (isMedium ? 'text-amber-700' : 'text-emerald-700');
                const textDark = isHigh ? 'text-rose-900' : (isMedium ? 'text-amber-900' : 'text-emerald-900');
                const arrowColor = isHigh ? 'text-rose-400 group-hover:text-rose-700' : (isMedium ? 'text-amber-400 group-hover:text-amber-700' : 'text-emerald-400 group-hover:text-emerald-700');

                return (
                  <div 
                    onClick={() => {
                      setCurrentScreen('risk-detail');
                    }}
                    className={`${cardBg} border p-4 rounded-3xl shadow-2xs hover:shadow-md transition-all cursor-pointer group text-left relative space-y-3`}
                  >
                    <div className="flex items-center justify-between">
                      <div className={`w-10 h-10 rounded-2xl ${iconBg} text-white flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform`}>
                        <ShieldAlert className="w-5 h-5 animate-pulse" />
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            playAudioRead(
                              `Alerte de vigilance pour le secteur ${userZone}. Taux de risque d'inondation évalué à ${currentRiskPct} pourcent.`,
                              `Moytul ndox ci ${userZone}. Risk bi am na ${currentRiskPct}%.`
                            );
                          }}
                          className="p-2 rounded-xl bg-white text-[#6C2BD9] hover:bg-purple-50 cursor-pointer transition-colors shadow-2xs border border-slate-200/60"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <ChevronRight className={`w-4 h-4 ${arrowColor} group-hover:translate-x-0.5 transition-all`} />
                      </div>
                    </div>

                    <div>
                      <div className={`text-[10px] font-black uppercase ${textColor} tracking-wider`}>
                        Indice Risque Inondation • {userZone}
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-2xl font-black text-slate-900 tracking-tight leading-none">{currentRiskPct}%</span>
                        <span className={`text-[10px] font-extrabold ${badgeBg} text-white px-2.5 py-0.5 rounded-full uppercase shadow-2xs`}>
                          {levelLabel}
                        </span>
                      </div>

                      <div className="w-full h-2.5 rounded-full bg-black/10 p-0.5 overflow-hidden mt-2">
                        <div className={`h-full rounded-full ${badgeBg} shadow-xs transition-all duration-500`} style={{ width: `${currentRiskPct}%` }} />
                      </div>
                    </div>

                    <div className={`flex items-center justify-between text-[10px] font-bold ${textColor} pt-1 border-t border-black/10`}>
                      <span>🌧️ Pluies & Bas-bassins</span>
                      <span className={`${textDark} font-extrabold flex items-center space-x-1`}>
                        <span>Analyse détaillée</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })()}

              {/* 2. GRILLE DE 4 CARTES D'ACTIONS D'ACCUEIL */}
              <div className="grid grid-cols-2 gap-3">
                {/* 1. MA ZONE À RISQUE (BLEU LÉGER) */}
                <button
                  type="button"
                  onClick={() => setCurrentScreen('zones')}
                  className="p-4 rounded-3xl bg-blue-50/90 border border-blue-200/80 hover:bg-blue-100/80 text-left transition-all cursor-pointer flex flex-col justify-between h-32 group shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
                      <ShieldAlert className="w-5 h-5" />
                    </div>
                    <ChevronRight className="w-4 h-4 text-blue-400 group-hover:text-blue-700 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-blue-950 tracking-tight">
                      MA ZONE À RISQUE
                    </div>
                    <div className="text-[10px] font-bold text-blue-700/80 mt-0.5">
                      Carte & alertes directes
                    </div>
                  </div>
                </button>

                {/* 2. ROUTES RECOMMANDÉES (VERT LÉGER) */}
                <button
                  type="button"
                  onClick={() => setCurrentScreen('routes')}
                  className="p-4 rounded-3xl bg-emerald-50/90 border border-emerald-200/80 hover:bg-emerald-100/80 text-left transition-all cursor-pointer flex flex-col justify-between h-32 group shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
                      <Navigation className="w-5 h-5" />
                    </div>
                    <ChevronRight className="w-4 h-4 text-emerald-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-emerald-950 tracking-tight">
                      ROUTES RECOMMANDÉES
                    </div>
                    <div className="text-[10px] font-bold text-emerald-700/80 mt-0.5">
                      Itinéraires sûrs & évacuations
                    </div>
                  </div>
                </button>

                {/* 3. INFOS AUDIO & SANTÉ (VIOLET LÉGER) */}
                <button
                  type="button"
                  onClick={() => setCurrentScreen('info')}
                  className="p-4 rounded-3xl bg-purple-50/90 border border-purple-200/80 hover:bg-purple-100/80 text-left transition-all cursor-pointer flex flex-col justify-between h-32 group shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-[#6C2BD9] text-white flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
                      <Volume2 className="w-5 h-5" />
                    </div>
                    <ChevronRight className="w-4 h-4 text-purple-400 group-hover:text-purple-700 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-purple-950 tracking-tight">
                      INFOS AUDIO & SANTÉ
                    </div>
                    <div className="text-[10px] font-bold text-purple-700/80 mt-0.5">
                      Conseils vocaux & Hôpitaux
                    </div>
                  </div>
                </button>

                {/* 4. MES SIGNALEMENTS (AMBRE / ORANGE LÉGER) */}
                <button
                  type="button"
                  onClick={() => setCurrentScreen('history')}
                  className="p-4 rounded-3xl bg-amber-50/90 border border-amber-200/80 hover:bg-amber-100/80 text-left transition-all cursor-pointer flex flex-col justify-between h-32 group shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-amber-600 text-white flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
                      <History className="w-5 h-5" />
                    </div>
                    <ChevronRight className="w-4 h-4 text-amber-400 group-hover:text-amber-700 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-amber-950 tracking-tight">
                      MES SIGNALEMENTS
                    </div>
                    <div className="text-[10px] font-bold text-amber-700/80 mt-0.5">
                      Historique & suivi Mairie
                    </div>
                  </div>
                </button>
              </div>

              {/* 3. BOUTON CARTE MÉTÉO (TAILLE RÉDUITE & DESIGN ULTRA-COMPACT) */}
              <button 
                type="button"
                onClick={() => setCurrentScreen('weather')}
                className="w-full bg-sky-50/90 hover:bg-sky-100/90 border border-sky-200/90 p-3 rounded-2xl shadow-2xs hover:shadow-md transition-all cursor-pointer group text-left flex items-center justify-between"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-xl bg-sky-500 text-white flex items-center justify-center shadow-2xs shrink-0 group-hover:scale-105 transition-transform">
                    <CloudRain className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-sky-950 flex items-center space-x-1.5">
                      <span>🌧️ Météo {userZone}</span>
                      <span className="text-[10px] font-extrabold text-sky-700 bg-sky-100/80 px-1.5 py-0.5 rounded-md border border-sky-200/60">28°C • Pluie</span>
                    </div>
                    <div className="text-[10px] font-bold text-sky-700/80 mt-0.5">
                      Prévisions des prochaines heures & 5 jours →
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-sky-400 group-hover:text-sky-700 group-hover:translate-x-0.5 transition-all shrink-0" />
              </button>
            </div>
          )}

          {/* ======================================================== */}
          {/* ÉCRAN DÉDIÉ — ANALYSE DÉTAILLÉE DU RISQUE (USERZONE)     */}
          {/* ======================================================== */}
          {currentScreen === 'risk-detail' && (() => {
            const currentRiskPct = getZoneRiskPercentage(userZone);
            const isHigh = currentRiskPct >= 80;
            const isMedium = currentRiskPct >= 50 && currentRiskPct < 80;
            const levelLabel = isHigh ? 'DANGER ÉLEVÉ' : (isMedium ? 'VIGILANCE MODÉRÉE' : 'RISQUE FAIBLE');
            const badgeBg = isHigh ? 'bg-rose-600' : (isMedium ? 'bg-amber-500' : 'bg-emerald-600');
            const borderTheme = isHigh ? 'border-rose-200 bg-rose-50/90' : (isMedium ? 'border-amber-200 bg-amber-50/90' : 'border-emerald-200 bg-emerald-50/90');
            const waterDepth = isHigh ? '35 cm à 50 cm d\'eau au sol' : (isMedium ? '10 cm à 25 cm d\'eau sur chaussée' : 'Niveau normal (0 à 5 cm)');
            const statusDesc = isHigh 
              ? `Inondation importante signalée dans les bas-bassins de ${userZone}. Circulation extrêmement difficile pour tous types de véhicules. Canaux d'évacuation totalement saturés.`
              : (isMedium 
                ? `Accumulation d'eau par endroit sur les axes de ${userZone}. Ralentir en véhicule et éviter les ruelles secondaires.`
                : `Secteur ${userZone} sous contrôle. Écoulement fluide de la pluie sans débordement signalé.`);

            return (
              <div className="space-y-4 animate-in fade-in duration-200 pb-16">
                {/* Header Back Button */}
                <button
                  type="button"
                  onClick={() => setCurrentScreen('home')}
                  className="inline-flex items-center space-x-2 text-xs font-black text-slate-700 hover:text-[#6C2BD9] cursor-pointer bg-white px-3.5 py-2 rounded-2xl border border-slate-200 shadow-2xs transition-all"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>← Retour à l'accueil</span>
                </button>

                {/* Page Title Header */}
                <div className="bg-white p-5 rounded-3xl border border-purple-100 shadow-xs flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">Analyse Détaillée du Risque</span>
                    <h2 className="text-xl font-black text-slate-900">{userZone}</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => playAudioRead(
                      `Analyse détaillée du risque d'inondation pour le secteur ${userZone}. Taux évalué à ${currentRiskPct} pourcent. ${statusDesc}`,
                      `Nga xam ndox am na ci ${userZone}. Risk bi ${currentRiskPct} percent la.`
                    )}
                    className="p-3 rounded-2xl bg-purple-50 text-[#6C2BD9] hover:bg-purple-100 cursor-pointer shadow-2xs border border-purple-200/60"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>

                {/* Big Risk Indicator */}
                <div className={`p-5 rounded-3xl border ${borderTheme} space-y-4 shadow-sm`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-2xl ${badgeBg} text-white flex items-center justify-center shadow-md shrink-0`}>
                        <ShieldAlert className="w-6 h-6 animate-pulse" />
                      </div>
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Niveau d'Alerte Actuel</span>
                        <div className="flex items-baseline space-x-2">
                          <span className="text-3xl font-black text-slate-900 tracking-tight">{currentRiskPct}%</span>
                          <span className={`text-xs font-black px-2.5 py-0.5 rounded-full text-white ${badgeBg} uppercase`}>
                            {levelLabel}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-3.5 rounded-full bg-slate-200/80 p-0.5 overflow-hidden">
                    <div className={`h-full rounded-full ${badgeBg} transition-all duration-500 shadow-xs`} style={{ width: `${currentRiskPct}%` }} />
                  </div>

                  <div className="text-xs font-bold text-slate-800 flex items-center space-x-2 pt-1 border-t border-black/10">
                    <Droplets className="w-4 h-4 text-sky-600" />
                    <span>Hauteur d'eau mesurée au sol : <strong className="text-slate-900">{waterDepth}</strong></span>
                  </div>
                </div>

                {/* Status Description */}
                <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-2xs space-y-2">
                  <h3 className="text-xs font-black uppercase text-slate-500 tracking-wider flex items-center space-x-1.5">
                    <Info className="w-4 h-4 text-[#6C2BD9]" />
                    <span>État de la situation sur le terrain</span>
                  </h3>
                  <p className="text-xs font-bold text-slate-700 leading-relaxed">
                    {statusDesc}
                  </p>
                </div>

                {/* Safety Measures */}
                <div className="bg-purple-50/80 p-5 rounded-3xl border border-purple-200 space-y-3 shadow-2xs">
                  <h3 className="text-xs font-black uppercase text-[#6C2BD9] tracking-wider flex items-center space-x-1.5">
                    <AlertTriangle className="w-4 h-4 text-[#6C2BD9]" />
                    <span>Consignes de sécurité recommandées</span>
                  </h3>
                  <div className="space-y-2 text-xs font-bold text-purple-950">
                    <div className="p-3 bg-white/80 rounded-2xl border border-purple-200/60">
                      1. Éviter d'emprunter les bas-bassins et zones habituelles de stagnation à {userZone}.
                    </div>
                    <div className="p-3 bg-white/80 rounded-2xl border border-purple-200/60">
                      2. Couper les disjoncteurs électriques au sol si l'eau s'approche du domicile.
                    </div>
                    <div className="p-3 bg-white/80 rounded-2xl border border-purple-200/60">
                      3. Garder les enfants et les personnes vulnérables ou âgées en sécurité au sec.
                    </div>
                  </div>
                </div>

                {/* Emergency Contacts Direct Call */}
                <div className="space-y-2">
                  <h3 className="text-xs font-black uppercase text-slate-500 tracking-wider">
                    Numéros d'Urgence Secours Dakar
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href="tel:18"
                      className="p-4 rounded-3xl bg-red-600 hover:bg-red-700 text-white text-center cursor-pointer font-black text-xs shadow-md transition-all flex items-center justify-center space-x-2"
                    >
                      <Phone className="w-4 h-4" />
                      <span>18 Pompiers</span>
                    </a>
                    <a
                      href="tel:1515"
                      className="p-4 rounded-3xl bg-blue-600 hover:bg-blue-700 text-white text-center cursor-pointer font-black text-xs shadow-md transition-all flex items-center justify-center space-x-2"
                    >
                      <Phone className="w-4 h-4" />
                      <span>1515 SAMU</span>
                    </a>
                  </div>
                </div>

                {/* Back to Home Button */}
                <button
                  type="button"
                  onClick={() => setCurrentScreen('home')}
                  className="w-full py-4 rounded-3xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs cursor-pointer shadow-lg transition-all"
                >
                  REVENIR À L'ACCUEIL
                </button>
              </div>
            );
          })()}

          {/* ======================================================== */}
          {/* ÉCRAN 5 — MÉTÉO DÉTAILLÉE                                 */}
          {/* ======================================================== */}
          {currentScreen === 'weather' && (
            <div className="space-y-4 animate-in fade-in duration-200 pb-16">
              <button
                type="button"
                onClick={() => setCurrentScreen('home')}
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-600 hover:text-[#6C2BD9] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Retour</span>
              </button>

              <div className="bg-gradient-to-b from-sky-500 to-blue-700 text-white p-6 rounded-3xl shadow-xl text-center space-y-4">
                <div className="flex justify-between items-center text-xs font-bold text-sky-100">
                  <span>Sénégal • Dakar</span>
                  <button
                    type="button"
                    onClick={() => playAudioRead(
                      "Météo Dakar : 28 degrés, forte pluie attendue cet après-midi avec 45 mm de précipitations. Humidité 88 pour cent.",
                      "Météo Dakar : 28 degrés, taw mu rëy tay ci ngoon."
                    )}
                    className="px-2.5 py-1 rounded-full bg-white/20 hover:bg-white/30 text-white text-[11px] font-black flex items-center space-x-1 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>🔊 ÉCOUTER LA MÉTÉO</span>
                  </button>
                </div>

                <div className="py-2">
                  <CloudRain className="w-20 h-20 mx-auto text-sky-100 animate-bounce" />
                  <div className="text-5xl font-black mt-2">28°C</div>
                  <div className="text-sm font-bold text-sky-100 mt-1">Pluie forte en cours</div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/20 text-xs">
                  <div className="p-2 bg-white/10 rounded-2xl backdrop-blur-md">
                    <Droplets className="w-4 h-4 mx-auto mb-1 text-sky-200" />
                    <span className="block text-[10px] text-sky-200">Humidité</span>
                    <span className="font-extrabold text-sm">88%</span>
                  </div>
                  <div className="p-2 bg-white/10 rounded-2xl backdrop-blur-md">
                    <Wind className="w-4 h-4 mx-auto mb-1 text-sky-200" />
                    <span className="block text-[10px] text-sky-200">Vent</span>
                    <span className="font-extrabold text-sm">24 km/h</span>
                  </div>
                  <div className="p-2 bg-white/10 rounded-2xl backdrop-blur-md">
                    <CloudRain className="w-4 h-4 mx-auto mb-1 text-sky-200" />
                    <span className="block text-[10px] text-sky-200">Pluie</span>
                    <span className="font-extrabold text-sm">45 mm</span>
                  </div>
                </div>
              </div>

              {/* Prévisions Heure par Heure */}
              <div className="bg-white p-4 rounded-3xl border border-purple-100 shadow-xs space-y-3">
                <h3 className="text-xs font-black uppercase text-slate-500 tracking-wider">
                  Prévisions des prochaines heures
                </h3>
                <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-none">
                  {[
                    { time: '12:00', temp: '28°C', icon: CloudRain, label: 'Forte pluie' },
                    { time: '14:00', temp: '27°C', icon: CloudRain, label: 'Orages' },
                    { time: '16:00', temp: '26°C', icon: CloudSun, label: 'Éclaircies' },
                    { time: '18:00', temp: '25°C', icon: CloudSun, label: 'Nuageux' },
                    { time: '20:00', temp: '24°C', icon: CloudSun, label: 'Sec' }
                  ].map((h, i) => {
                    const HIcon = h.icon;
                    return (
                      <div key={i} className="flex-1 min-w-[70px] p-3 rounded-2xl bg-slate-50 text-center border border-slate-100">
                        <span className="text-[11px] font-bold text-slate-500 block">{h.time}</span>
                        <HIcon className="w-6 h-6 mx-auto my-1.5 text-[#6C2BD9]" />
                        <span className="text-xs font-black block text-slate-900">{h.temp}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Prévisions Prochains Jours */}
              <div className="bg-white p-4 rounded-3xl border border-purple-100 shadow-xs space-y-2">
                <h3 className="text-xs font-black uppercase text-slate-500 tracking-wider">
                  Prévisions 5 jours
                </h3>
                <div className="divide-y divide-slate-100">
                  {[
                    { day: 'Aujourd’hui', status: 'Pluie forte', temp: '28° / 23°', icon: CloudRain },
                    { day: 'Demain (Lundi)', status: 'Averses éparses', temp: '29° / 24°', icon: CloudRain },
                    { day: 'Mardi', status: 'Nuageux & humide', temp: '30° / 25°', icon: CloudSun },
                    { day: 'Mercredi', status: 'Risque de forte pluie', temp: '27° / 23°', icon: CloudRain },
                    { day: 'Jeudi', status: 'Beau temps', temp: '31° / 26°', icon: CloudSun }
                  ].map((d, idx) => {
                    const DIcon = d.icon;
                    return (
                      <div key={idx} className="py-3 flex items-center justify-between text-xs">
                        <div className="flex items-center space-x-3">
                          <DIcon className="w-5 h-5 text-[#6C2BD9]" />
                          <div>
                            <div className="font-bold text-slate-900">{d.day}</div>
                            <div className="text-[10px] text-slate-500">{d.status}</div>
                          </div>
                        </div>
                        <div className="font-black text-slate-900">{d.temp}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* ÉCRAN 6 — ZONES À RISQUE (LISTE CLAIRE)                  */}
          {/* ======================================================== */}
          {currentScreen === 'zones' && (
            <div className="space-y-4 animate-in fade-in duration-200 pb-16">
              <div className="bg-white p-4 rounded-3xl border border-purple-100 shadow-xs flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black text-slate-900">Zones à risque</h2>
                
                </div>
                <button
                  type="button"
                  onClick={() => playAudioRead(
                    "Liste des zones à risque inondation. Keur Massar et Grand Yoff sont en danger élevé. Ouakam est en vigilance modérée.",
                    "Limm wu barap yiy am ndox. Keur Massar ak Grand Yoff am nañu ndox mu yaatu lool."
                  )}
                  className="p-2.5 rounded-2xl bg-purple-100 text-[#6C2BD9] hover:bg-purple-200 cursor-pointer"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              {/* LISTE DES ZONES À RISQUE (CLIQUABLES POUR DÉTAILS) */}
              <div className="space-y-3">
                {[
                  {
                    id: 'z-1',
                    name: 'Grand Yoff  & Keur Massar',
                    commune: 'Ville de Dakar / Keur Massar',
                    level: 'danger',
                    levelLabel: '🔴 DANGER ÉLEVÉ',
                    updatedAgo: 'Il y a 10 min',
                    waterDepth: '50 cm d\'eau au sol',
                    description: 'Inondation majeure dans les bas-bassins d\'Arafat. Circulation impossible pour tous véhicules. Canaux d\'évacuation totalement saturés.',
                    recommendations: [
                      '1. Éviter absolument d\'emprunter la route d\'Arafat',
                      '2. Couper les disjoncteurs électriques au sol',
                      '3. Garder les enfants et personnes âgées à l\'abri'
                    ],
                    emergencyPhone: '18 (Sapeurs-Pompiers)',
                    audioFr: 'Zone Grand Yoff Arafat : danger élevé. Inondation importante avec 50 centimètres d\'eau. Évitez impérativement la zone.',
                    audioWo: 'Grand Yoff Arafat : ndox mu rëy. Moytul fofu.'
                  },
                  {
                    id: 'z-2',
                    name: 'Ouakam Comico & CITE AVION',
                    commune: 'Commune d\'Ouakam',
                    level: 'vigilance',
                    levelLabel: '🟠 VIGILANCE',
                    updatedAgo: 'Il y a 25 min',
                    waterDepth: '15 à 25 cm d\'eau sur chaussée',
                    description: 'Accumulation d\'eau au niveau de la Rue Comico et du rond-point Mamelles. Passage lent et délicat des véhicules.',
                    recommendations: [
                      '1. Ralentir fortement en véhicule',
                      '2. Contourner par la Corniche Ouest si possible',
                      '3. Signaler tout débordement de canalisation'
                    ],
                    emergencyPhone: '1515 (SAMU Dakar)',
                    audioFr: 'Zone Ouakam Comico : vigilance modérée. Accumulation d\'eau sur les routes. Soyez prudents.',
                    audioWo: 'Ouakam Comico : ndox am na ci yoon wi.'
                  },
                  {
                    id: 'z-3',
                    name: 'Mermoz, Sacré-Cœur & Parcelles',
                    commune: 'Mermoz Sacré-Cœur',
                    level: 'faible',
                    levelLabel: '🟢 RISQUE FAIBLE',
                    updatedAgo: 'Il y a 1h',
                    waterDepth: 'Niveau d\'eau normal (0-5 cm)',
                    description: 'Situation sous contrôle. Canaux de drainage fluides et circulation praticable sans danger.',
                    recommendations: [
                      '1. Axes routiers totalement dégagés',
                      '2. Maintenir les canalisations de quartier propres'
                    ],
                    emergencyPhone: '1515 (SAMU Dakar)',
                    audioFr: 'Mermoz et Parcelles Assainies : risque faible. Situation normale et routes praticables.',
                    audioWo: 'Mermoz ak Parcelles : bakh na, ndox amul bu yaatu.'
                  }
                ].map((zItem) => (
                  <div 
                    key={zItem.id}
                    onClick={() => setSelectedRiskZoneModal(zItem as RiskZoneDetail)}
                    className={`bg-white p-4 rounded-3xl border-2 space-y-3 cursor-pointer shadow-sm hover:shadow-md hover:scale-[1.01] transition-all ${
                      zItem.level === 'danger' ? 'border-red-200' : zItem.level === 'vigilance' ? 'border-amber-200' : 'border-emerald-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`px-3 py-1 rounded-full text-white text-[10px] font-black flex items-center space-x-1 ${
                        zItem.level === 'danger' ? 'bg-red-600' : zItem.level === 'vigilance' ? 'bg-amber-500' : 'bg-emerald-600'
                      }`}>
                        {zItem.level === 'danger' && <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
                        <span>{zItem.levelLabel}</span>
                      </span>
                      <span className="text-[10px] font-bold text-slate-400">{zItem.updatedAgo}</span>
                    </div>

                    <div>
                      <h3 className="text-lg font-black text-slate-900 flex items-center justify-between">
                        <span>{zItem.name}</span>
                        <ChevronRight className="w-5 h-5 text-slate-400" />
                      </h3>
                      <p className="text-xs text-slate-600 font-medium mt-1">
                        {zItem.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-end pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          playAudioRead(zItem.audioFr, zItem.audioWo);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-purple-50 text-[#6C2BD9] hover:bg-purple-100 text-xs font-black flex items-center space-x-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>🔊 ÉCOUTER</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* SECTION NOUVELLE : HÔPITAUX & POSTES DE SANTÉ À PROXIMITÉ (CARTE + 3 HÔPITAUX) */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black uppercase text-slate-500 tracking-wider flex items-center space-x-1.5">
                    <Stethoscope className="w-4 h-4 text-[#6C2BD9]" />
                    <span>Carte & Urgences à proximité</span>
                  </h3>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    GPS Actif (Dakar)
                  </span>
                </div>

                {/* CARTE VISUELLE INTERACTIVE STYLE GOOGLE MAPS DES HÔPITAUX */}
                <div className="relative bg-[#e5e3df] rounded-3xl overflow-hidden shadow-lg border-2 border-slate-300 h-64 flex flex-col justify-between p-3 select-none">
                  {/* Vector map roads & terrain layer */}
                  <div className="absolute inset-0 bg-[#e8e6e0]">
                    {/* Ocean Water Layer */}
                    <div className="absolute top-0 left-0 w-28 h-full bg-[#aadaff] rounded-r-full opacity-80 border-r border-[#80bfff]" />
                    <div className="absolute top-4 left-4 text-[9px] font-black text-sky-800 tracking-widest uppercase rotate-[-90deg]">
                      Océan Atlantique
                    </div>

                    {/* Main Arterial Roads */}
                    <div className="absolute top-1/2 left-0 right-0 h-4 bg-amber-200 border-y border-amber-300 transform -rotate-12" />
                    <div className="absolute top-0 bottom-0 left-1/2 w-4 bg-white border-x border-slate-300 transform rotate-45" />
                    <div className="absolute top-1/3 left-0 right-0 h-3 bg-white border-y border-slate-300 transform rotate-6" />

                    {/* Green Parks */}
                    <div className="absolute bottom-3 left-24 w-24 h-16 bg-[#c4ecc8] rounded-3xl opacity-70 border border-[#a3e0a8]" />
                    <div className="absolute top-6 right-8 w-20 h-14 bg-[#c4ecc8] rounded-full opacity-60" />

                    {/* Neighborhood labels */}
                    <div className="absolute top-8 left-32 text-[10px] font-black text-slate-500 tracking-wider">OUAKAM</div>
                    <div className="absolute top-24 right-12 text-[10px] font-black text-slate-500 tracking-wider">SACRÉ-CŒUR 3</div>
                    <div className="absolute bottom-8 right-20 text-[10px] font-black text-slate-500 tracking-wider">FANN RÉSIDENCE</div>
                  </div>

                  {/* Google Maps Search Bar Overlay */}
                  <div className="relative z-10 bg-white/95 backdrop-blur-md px-3 py-2 rounded-2xl shadow-md border border-slate-200 flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2 text-slate-700 font-bold truncate">
                      <Search className="w-4 h-4 text-red-500 shrink-0" />
                      <span className="truncate">Hôpitaux & Urgences (Dakar)</span>
                    </div>
                    <div className="flex items-center space-x-1 shrink-0">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black">
                        GPS Précis
                      </span>
                    </div>
                  </div>

                  {/* Google Maps Red Pins Markers */}
                  <div className="relative z-10 my-auto h-32 w-full flex items-center justify-around px-2">
                    {/* Pin 1: Centre de Santé de Ouakam */}
                    <div 
                      onClick={() => playAudioRead("Centre de santé de Ouakam. Posté à 800 mètres. Urgences ouvertes 24h/24.")}
                      className="flex flex-col items-center cursor-pointer group transform hover:scale-110 transition-transform"
                    >
                      <div className="px-2 py-1 bg-white text-slate-900 font-black text-[10px] rounded-lg shadow-md border border-slate-200 group-hover:bg-red-600 group-hover:text-white transition-colors">
                        Ouakam (800m)
                      </div>
                      <div className="w-8 h-8 rounded-full bg-red-600 border-2 border-white shadow-lg flex items-center justify-center text-white font-bold -mt-1 group-hover:animate-bounce">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <div className="w-2 h-2 bg-red-600 rotate-45 -mt-1.5 shadow-sm" />
                    </div>

                    {/* Pin 2: Sacré-Cœur 3 */}
                    <div 
                      onClick={() => playAudioRead("Poste de santé Sacré Cœur 3. Situé à 1.5 kilomètres.")}
                      className="flex flex-col items-center cursor-pointer group transform hover:scale-110 transition-transform"
                    >
                      <div className="px-2 py-1 bg-white text-slate-900 font-black text-[10px] rounded-lg shadow-md border border-slate-200 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                        Sacré-Cœur (1.5km)
                      </div>
                      <div className="w-8 h-8 rounded-full bg-purple-600 border-2 border-white shadow-lg flex items-center justify-center text-white font-bold -mt-1 group-hover:animate-bounce">
                        <Stethoscope className="w-4 h-4" />
                      </div>
                      <div className="w-2 h-2 bg-purple-600 rotate-45 -mt-1.5 shadow-sm" />
                    </div>

                    {/* Pin 3: Hôpital Fann SAMU */}
                    <div 
                      onClick={() => playAudioRead("Hôpital National de Fann et SAMU 15 15. À 3.2 kilomètres.")}
                      className="flex flex-col items-center cursor-pointer group transform hover:scale-110 transition-transform"
                    >
                      <div className="px-2 py-1 bg-white text-slate-900 font-black text-[10px] rounded-lg shadow-md border border-slate-200 group-hover:bg-rose-600 group-hover:text-white transition-colors">
                        Fann SAMU 1515
                      </div>
                      <div className="w-8 h-8 rounded-full bg-rose-600 border-2 border-white shadow-lg flex items-center justify-center text-white font-bold -mt-1 group-hover:animate-bounce">
                        <HeartPulse className="w-4 h-4" />
                      </div>
                      <div className="w-2 h-2 bg-rose-600 rotate-45 -mt-1.5 shadow-sm" />
                    </div>
                  </div>

                  {/* Google Maps Bottom Bar & Controls */}
                  <div className="relative z-10 flex items-end justify-between">
                    <div className="bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-xl text-[10px] font-black text-slate-700 shadow-xs border border-slate-200 flex items-center space-x-1">
                      <span className="text-red-500 font-extrabold">Google</span>
                      <span>Maps Dakar</span>
                    </div>

                    {/* Map Zoom Controls */}
                    <div className="flex items-center space-x-1.5 bg-white/95 backdrop-blur-md p-1 rounded-xl shadow-md border border-slate-200">
                      <button 
                        type="button" 
                        onClick={() => alert("Zoom carte +")}
                        className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 font-black text-slate-800 text-sm flex items-center justify-center cursor-pointer"
                      >
                        +
                      </button>
                      <button 
                        type="button" 
                        onClick={() => alert("Zoom carte -")}
                        className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 font-black text-slate-800 text-sm flex items-center justify-center cursor-pointer"
                      >
                        -
                      </button>
                      <button 
                        type="button" 
                        onClick={() => playAudioRead("Ma position détectée à Ouakam Dakar.")}
                        className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 font-black text-sm flex items-center justify-center cursor-pointer"
                      >
                        <Crosshair className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* LES 3 HÔPITAUX EN CARTE INDIVIDUELLE CI-DESSOUS */}
                <div className="space-y-2.5 pt-1">
                  {[
                    {
                      id: 'h-1',
                      name: 'Centre de Santé de Ouakam',
                      type: 'Poste de Santé Public',
                      distance: '800m • Ouakam Comico',
                      status: 'Ouvert 24h/24',
                      phone: '777 860 12 34',
                      services: 'Urgences, Pédiatrie, Premiers secours',
                      color: 'border-blue-200 bg-blue-50/40 text-blue-900'
                    },
                    {
                      id: 'h-2',
                      name: 'Hôpital de Santé Privé Sacré-Cœur 3',
                      type: 'Centre Médical',
                      distance: '1.5 km • Mermoz Sacré-Cœur',
                      status: 'Ouvert jusqu\'à 22h',
                      phone: '76 825 56 78',
                      services: 'Soins infirmiers, Traitement Paludisme',
                      color: 'border-purple-200 bg-purple-50/40 text-purple-900'
                    },
                    {
                      id: 'h-3',
                      name: 'Hôpital National de Fann & SAMU',
                      type: 'Hôpital Régional d\'Urgence',
                      distance: '3.2 km • Fann Résidence',
                      status: 'SAMU 1515 — 24h/24',
                      phone: '775691515',
                      services: 'Urgences graves, Réanimation, Ambulances',
                      color: 'border-rose-200 bg-rose-50/40 text-rose-900'
                    }
                  ].map((hosp) => (
                    <div key={hosp.id} className={`p-4 rounded-3xl border-2 shadow-xs space-y-2.5 ${hosp.color}`}>
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <div className="p-2.5 rounded-2xl bg-white shadow-xs shrink-0 mt-0.5">
                            <Building2 className="w-6 h-6 text-[#6C2BD9]" />
                          </div>
                          <div>
                            <h4 className="text-sm font-black text-slate-900">{hosp.name}</h4>
                            <div className="text-[11px] font-bold text-slate-500 flex items-center space-x-1 mt-0.5">
                              <MapPin className="w-3 h-3 text-[#6C2BD9]" />
                              <span>{hosp.distance}</span>
                            </div>
                          </div>
                        </div>
                        <span className="text-[10px] font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full shrink-0">
                          {hosp.status}
                        </span>
                      </div>

                      <div className="text-xs font-semibold text-slate-700 bg-white/70 p-2.5 rounded-2xl border border-slate-100 flex items-center justify-between">
                        <span>🩺 {hosp.services}</span>
                        <a
                          href={`tel:${hosp.phone.replace(/\D/g, '')}`}
                          onClick={(e) => e.stopPropagation()}
                          className="px-3 py-1 rounded-xl bg-[#6C2BD9] hover:bg-[#5b21b6] text-white font-extrabold text-[11px] flex items-center space-x-1 cursor-pointer shrink-0"
                        >
                          <PhoneCall className="w-3 h-3" />
                          <span>{hosp.phone}</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* ÉCRAN 7 — ROUTES RECOMMANDÉES                            */}
          {/* ======================================================== */}
          {currentScreen === 'routes' && (
            <div className="space-y-4 animate-in fade-in duration-200 pb-16">
              <div className="bg-white p-4 rounded-3xl border border-purple-100 shadow-xs flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black text-slate-900">Routes recommandées</h2>
                  <p className="text-xs font-semibold text-slate-500">
                    Itinéraires sûrs & axes bloqués
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => playAudioRead(
                    "Recommandations de routes : prenez la Corniche Ouest et la VDR Sacré-Cœur. Évitez l'Avenue Cheikh Anta Diop hauteur Ouakam.",
                    "Yoon yiy bakh : jëlal Corniche Ouest. Moytul Avenue Cheikh Anta Diop."
                  )}
                  className="p-2.5 rounded-2xl bg-purple-100 text-[#6C2BD9] hover:bg-purple-200 cursor-pointer"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              {/* 🟢 ROUTES CONSEILLÉES */}
              <div className="space-y-2">
                <h3 className="text-xs font-black uppercase text-emerald-700 tracking-wider flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>🟢 ROUTES CONSEILLÉES (SÛRES)</span>
                </h3>

                <div className="space-y-2">
                  <div className="bg-white p-4 rounded-2xl border border-emerald-200 shadow-2xs flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-700">
                        <Navigation className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-black text-slate-900">Corniche Ouest (Dakar)</div>
                        <div className="text-xs text-emerald-700 font-bold">Circulation fluide & sûre</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400">12 min</span>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-emerald-200 shadow-2xs flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-700">
                        <Navigation className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-black text-slate-900">VDR Sacré-Cœur 3</div>
                        <div className="text-xs text-emerald-700 font-bold">Évacuation d'eau fonctionnelle</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400">20 min</span>
                  </div>
                </div>
              </div>

              {/* 🔴 ROUTES À ÉVITER */}
              <div className="space-y-2 pt-2">
                <h3 className="text-xs font-black uppercase text-red-700 tracking-wider flex items-center space-x-1">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                  <span>🔴 ROUTES À ÉVITER (DANGER / INONDÉES)</span>
                </h3>

                <div className="space-y-2">
                  <div className="bg-white p-4 rounded-2xl border border-red-200 shadow-2xs flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 rounded-xl bg-red-100 text-red-700">
                        <ShieldAlert className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-black text-slate-900">Avenue Cheikh Anta Diop (Ouakam)</div>
                        <div className="text-xs text-red-700 font-bold">Inondée (40 cm d'eau) — Contourner</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400">5 min</span>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-red-200 shadow-2xs flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 rounded-xl bg-red-100 text-red-700">
                        <ShieldAlert className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-black text-slate-900">Route d'Arafat (Grand Yoff)</div>
                        <div className="text-xs text-red-700 font-bold">Accès impossible / Impasse</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400">15 min</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* ÉCRAN 8 — SIGNALER UNE INONDATION (WIZARD 3 ÉTAPES)       */}
          {/* ======================================================== */}
          {currentScreen === 'report' && (
            <div className="space-y-4 animate-in fade-in duration-200 pb-16">
              {!reportSuccess ? (
                <>
                  <div className="bg-white p-4 rounded-3xl border border-purple-100 shadow-xs flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-black text-slate-900">Signaler un problème</h2>
                      <p className="text-xs font-semibold text-[#6C2BD9]">
                        Étape {reportStep} sur 2
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (reportStep === 1) playAudioRead("Étape 1 : Sélectionnez le problème à signaler.", "Yoon 1 : Tannal lo giss.");
                        if (reportStep === 2) playAudioRead("Étape 2 : Enregistrez un message vocal ou une photo puis validez.", "Yoon 2 : Yonnee sa yeete.");
                      }}
                      className="p-2.5 rounded-2xl bg-purple-100 text-[#6C2BD9] hover:bg-purple-200 cursor-pointer"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>

                  {/* ÉTAPE 1 : QUE VOYEZ-VOUS ? (CHOIX RAPIDE) */}
                  {reportStep === 1 && (
                    <div className="space-y-4 animate-in zoom-in-95 duration-150">
                      <div className="text-center space-y-1">
                        <h3 className="text-base font-black text-slate-900">
                          Que voulez-vous signaler ?
                        </h3>
                        <p className="text-xs font-bold text-slate-500">
                          Sélectionnez le problème pour passer directement à l'envoi
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { id: 'inondation', label: 'Inondation majeure', icon: Droplets, color: 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]' },
                          { id: 'maison', label: 'Maison inondée', icon: Home, color: 'bg-[#FFF7ED] border-[#FED7AA] text-[#C2410C]' },
                          { id: 'route_bloquee', label: 'Route bloquée', icon: AlertTriangle, color: 'bg-[#FEF2F2] border-[#FECACA] text-[#DC2626]' },
                          { id: 'eau_stagnante', label: 'Eau stagnante', icon: Droplets, color: 'bg-[#F0FDF4] border-[#BBF7D0] text-[#15803D]' },
                          { id: 'moustiques', label: 'Risque moustiques', icon: HeartPulse, color: 'bg-[#FAF5FF] border-[#E9D5FF] text-[#7E22CE]' },
                          { id: 'besoin_medical', label: 'Urgence médicale', icon: Activity, color: 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C]' }
                        ].map((opt) => {
                          const OIcon = opt.icon;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => {
                                setReportWaterLevel(opt.label);
                                setReportSituation(opt.label);
                                setReportStep(2); // PASSE DIRECTEMENT À L'ÉTAPE DE VALIDATION & AUDIO
                              }}
                              className={`p-4 rounded-3xl border-2 text-center transition-all cursor-pointer shadow-sm flex flex-col items-center justify-center space-y-2.5 h-32 hover:scale-[1.03] ${opt.color}`}
                            >
                              <div className="w-12 h-12 rounded-2xl bg-white/80 backdrop-blur-md flex items-center justify-center shadow-xs">
                                <OIcon className="w-7 h-7" />
                              </div>
                              <span className="text-xs font-black leading-tight">
                                {opt.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* ÉTAPE 2 : VALIDATION DIRECTE, AUDIO VOCAL & PHOTO */}
                  {reportStep === 2 && (
                    <div className="space-y-4 animate-in zoom-in-95 duration-150">
                      <div className="text-center space-y-1">
                        <h3 className="text-base font-black text-slate-900">
                          Étape 2 : Vocal, Photo & Envoi
                        </h3>
                        <p className="text-xs font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-full inline-block">
                          Problème : <strong>{reportWaterLevel}</strong>
                        </p>
                      </div>

                      {/* OPTION AUDIO : ENREGISTRER UN MESSAGE VOCAL (SIGNALEMENT PAR LA VOIX) */}
                      <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-4 rounded-3xl border-2 border-purple-200 space-y-3 shadow-xs">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2.5">
                            <div className="p-2.5 rounded-2xl bg-[#6C2BD9] text-white shadow-xs">
                              <Mic className="w-5 h-5" />
                            </div>
                            <div>
                              <h4 className="text-xs font-black text-slate-900">Signaler par Message Vocal</h4>
                              <p className="text-[10px] font-bold text-purple-700">Expliquez à la voix sans écrire</p>
                            </div>
                          </div>
                          {hasRecordedAudio && (
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black flex items-center space-x-1 border border-emerald-200">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                              <span>Vocal prêt</span>
                            </span>
                          )}
                        </div>

                        {!isRecordingAudio && !hasRecordedAudio && (
                          <button
                            type="button"
                            onClick={() => {
                              setIsRecordingAudio(true);
                              setAudioRecordTime(0);
                              playAudioRead("Enregistrement vocal démarré. Parlez clairement pour expliquer la situation.");
                            }}
                            className="w-full py-3.5 rounded-2xl bg-[#6C2BD9] hover:bg-[#5b21b6] text-white font-extrabold text-xs flex items-center justify-center space-x-2 cursor-pointer shadow-md transition-all"
                          >
                            <Mic className="w-4 h-4 animate-bounce" />
                            <span>DÉMARRER L'ENREGISTREMENT VOCAL</span>
                          </button>
                        )}

                        {isRecordingAudio && (
                          <div className="p-4 rounded-2xl bg-red-600 text-white text-center space-y-2 animate-pulse">
                            <div className="flex items-center justify-center space-x-2">
                              <Radio className="w-5 h-5 text-white animate-spin" />
                              <span className="text-xs font-black uppercase tracking-wider">Micro actif • Parlez maintenant</span>
                            </div>
                            <div className="text-2xl font-black tracking-widest font-mono">
                              00:{audioRecordTime < 10 ? `0${audioRecordTime}` : audioRecordTime}
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setIsRecordingAudio(false);
                                setHasRecordedAudio(true);
                                playAudioRead("Message vocal enregistré avec succès.");
                              }}
                              className="w-full py-2.5 rounded-xl bg-white text-red-700 font-extrabold text-xs cursor-pointer shadow-sm hover:bg-red-50"
                            >
                              ⏹️ ARRÊTER ET CONSERVER LE VOCAL
                            </button>
                          </div>
                        )}

                        {hasRecordedAudio && !isRecordingAudio && (
                          <div className="bg-white p-3 rounded-2xl border border-purple-200 flex items-center justify-between shadow-xs">
                            <div className="flex items-center space-x-2.5">
                              <button
                                type="button"
                                onClick={() => {
                                  setIsPlayingRecordPreview(!isPlayingRecordPreview);
                                  playAudioRead("Lecture de votre message vocal enregistré.");
                                }}
                                className="p-2.5 rounded-xl bg-purple-100 text-[#6C2BD9] hover:bg-purple-200 cursor-pointer"
                              >
                                {isPlayingRecordPreview ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4 text-[#6C2BD9]" />}
                              </button>
                              <div className="text-xs font-bold text-slate-800">
                                <div>Audio vocal (00:{audioRecordTime < 10 ? `0${audioRecordTime}` : audioRecordTime})</div>
                                <div className="text-[10px] text-emerald-600 font-black">Joint à l'alerte municipale</div>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setHasRecordedAudio(false);
                                setAudioRecordTime(0);
                              }}
                              className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>

                      {/* GPS Location Indicator Box */}
                      <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-xs flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="p-2.5 rounded-2xl bg-purple-100 text-[#6C2BD9]">
                            <Crosshair className="w-5 h-5 animate-spin" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-slate-500">📍 Position géolocalisée</div>
                            <div className="text-sm font-black text-slate-900">{userZone}, Dakar</div>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                          GPS Actif
                        </span>
                      </div>

                      {/* Photo Upload Option */}
                      <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-xs space-y-2 text-center">
                        <Camera className="w-7 h-7 mx-auto text-[#6C2BD9]" />
                        <div className="text-xs font-bold text-slate-900">Ajouter une photo du terrain (Facultatif)</div>
                        <button
                          type="button"
                          onClick={() => setReportPhoto('https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=400&q=80')}
                          className="px-4 py-2 rounded-xl bg-purple-100 text-[#6C2BD9] hover:bg-purple-200 text-xs font-extrabold cursor-pointer inline-flex items-center space-x-1"
                        >
                          <Camera className="w-4 h-4" />
                          <span>{reportPhoto ? 'Photo ajoutée ✓' : 'Prendre une photo'}</span>
                        </button>
                      </div>

                      {/* Action Buttons */}
                      <div className="space-y-2 pt-2">
                        <button
                          type="button"
                          disabled={isSubmittingReport}
                          onClick={() => {
                            setIsSubmittingReport(true);
                            setTimeout(() => {
                              setIsSubmittingReport(false);
                              setReportSuccess(true);
                              const newRep: UserReport = {
                                id: `rep-${Date.now()}`,
                                waterLevel: reportWaterLevel || 'Inondation importante',
                                situation: hasRecordedAudio ? '🎙️ Message vocal joint' : 'Signalement citoyen',
                                location: `${userZone}, Dakar`,
                                date: 'À l’instant',
                                status: 'en_cours',
                                photoUrl: reportPhoto || undefined
                              };
                              setReportsHistory([newRep, ...reportsHistory]);
                              playAudioRead("Votre signalement et votre message vocal ont été transmis à la cellule d'urgence.");
                            }, 1000);
                          }}
                          className="w-full py-4 rounded-2xl bg-[#EF4444] hover:bg-[#DC2626] text-white font-black text-sm shadow-xl shadow-red-500/25 transition-all cursor-pointer flex items-center justify-center space-x-2"
                        >
                          {isSubmittingReport ? (
                            <span className="flex items-center space-x-2">
                              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              <span>TRANSMISSION À LA MAIRIE...</span>
                            </span>
                          ) : (
                            <span className="flex items-center space-x-2">
                              <CheckCircle2 className="w-5 h-5" />
                              <span>ENVOYER LE SIGNALEMENT IMMÉDIATEMENT</span>
                            </span>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => setReportStep(1)}
                          className="w-full py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                        >
                          ← Choisir un autre problème
                        </button>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                /* CONFIRMATION SCREEN */
                <div className="py-8 text-center space-y-6 animate-in zoom-in-95 duration-250">
                  <div className="w-24 h-24 mx-auto rounded-full bg-emerald-100 border-4 border-emerald-300 text-emerald-600 flex items-center justify-center shadow-xl animate-bounce">
                    <CheckCircle2 className="w-14 h-14" />
                  </div>

                  <div>
                    <h2 className="text-2xl font-black text-slate-900">Signalement envoyé !</h2>
                    <p className="text-xs text-slate-600 font-medium mt-2 max-w-xs mx-auto leading-relaxed">
                      Merci d’avoir aidé votre communauté. Les équipes municipales et les délégués de quartier sont notifiés.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setReportSuccess(false);
                      setReportStep(1);
                      setCurrentScreen('history');
                    }}
                    className="w-full py-4 rounded-2xl bg-[#6C2BD9] hover:bg-[#5b21b6] text-white font-black text-sm shadow-xl cursor-pointer"
                  >
                    VOIR MES SIGNALEMENTS
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ======================================================== */}
          {/* ÉCRAN 9 — SENSIBILISATION & SANTÉ (ILLUSTRÉ & PERCUTANT)  */}
          {/* ======================================================== */}
          {currentScreen === 'info' && (
            <div className="space-y-4 animate-in fade-in duration-200 pb-16">
              <div className="bg-white p-4 rounded-3xl border border-purple-100 shadow-xs flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black text-slate-900">Sensibilisation & Santé</h2>
                  <p className="text-xs font-semibold text-[#6C2BD9]">
                    Gestes vitaux & Prévention épidémies
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => playAudioRead(
                    "Guide de sensibilisation santé et prévention des inondations. Écoutez chaque consigne pour protéger votre famille.",
                    "Limm wu am solo ngir aar sa wa kër ci ndox ak jàngoro."
                  )}
                  className="p-2.5 rounded-2xl bg-purple-100 text-[#6C2BD9] hover:bg-purple-200 cursor-pointer"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              {/* FICHE 1 : SÉCURITÉ INONDATIONS & ÉLECTRICITÉ */}
              <div className="bg-gradient-to-br from-red-50 to-rose-50 border-2 border-red-200 p-5 rounded-3xl space-y-4 shadow-sm">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-red-600 text-white rounded-2xl shadow-md">
                      <ShieldAlert className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-base font-black text-red-950">Sécurité Inondations & Électricité</h3>
                      <p className="text-[11px] font-bold text-red-700">Prévention électrocution & eau contaminée</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => playAudioRead(
                      "Consignes de sécurité inondation : 1. Ne touchez jamais aux prises sous l'eau. 2. Ne marchez pas pieds nus. 3. Éloignez les enfants des regards débordants.",
                      "Moytul courant mi ci ndox mi. Bul dox tanku neen."
                    )}
                    className="p-2 rounded-xl bg-white text-red-700 hover:bg-red-100 shadow-xs cursor-pointer shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2.5 pt-1 text-xs">
                  <div className="bg-white p-3 rounded-2xl border border-red-100 flex items-start space-x-3">
                    <Zap className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-red-950 block">Couper le disjoncteur au sol</strong>
                      <span className="text-slate-600 font-medium">Ne touchez aucun câble ou prise électrique en contact avec l'eau.</span>
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-2xl border border-red-100 flex items-start space-x-3">
                    <Droplets className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900 block">Ne pas marcher pieds nus</strong>
                      <span className="text-slate-600 font-medium">L'eau stagnante véhicule des bactéries, parasites et verre brisé.</span>
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-2xl border border-red-100 flex items-start space-x-3">
                    <AlertOctagon className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900 block">Surveiller les enfants</strong>
                      <span className="text-slate-600 font-medium">Interdire toute baignade dans les cuvettes ou canaux d'eau de pluie.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* FICHE 2 : LUTTE CONTRE LE PALUDISME & MOUSTIQUES */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-100/60 border-2 border-purple-200 p-5 rounded-3xl space-y-4 shadow-sm">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-[#6C2BD9] text-white rounded-2xl shadow-md">
                      <Bug className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-base font-black text-purple-950">Protection contre le Paludisme</h3>
                      <p className="text-[11px] font-bold text-purple-700">Éliminer les gîtes larvaires de moustiques</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => playAudioRead(
                      "Protection contre le paludisme : Dormez chaque nuit sous moustiquaire imprégnée. Videz tous les bidons et pneus d'eau stagnante.",
                      "Moytul yaamb ji. Fanal ci biir moustiquaire bu fess."
                    )}
                    className="p-2 rounded-xl bg-white text-[#6C2BD9] hover:bg-purple-100 shadow-xs cursor-pointer shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2.5 pt-1 text-xs">
                  <div className="bg-white p-3 rounded-2xl border border-purple-100 flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-purple-950 block">Moustiquaire Imprégnée MILDA</strong>
                      <span className="text-slate-600 font-medium">Faire dormir toute la famille (enfants & femmes enceintes) sous moustiquaire.</span>
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-2xl border border-purple-100 flex items-start space-x-3">
                    <Droplets className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900 block">Vider les réservoirs d'eau stagnante</strong>
                      <span className="text-slate-600 font-medium">Renverser boîtes de conserve, vieux pneus et récipients ouverts dans la cour.</span>
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-2xl border border-purple-100 flex items-start space-x-3">
                    <HeartPulse className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900 block">Consultation rapide en cas de fièvre</strong>
                      <span className="text-slate-600 font-medium">Ne pas attendre : se rendre directement au poste de santé le plus proche.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* FICHE 3 : NUMÉROS UTILES & SECOURS DAKAR */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 p-5 rounded-3xl space-y-3 shadow-sm">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-md">
                    <Stethoscope className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-blue-950">Numéros Utiles & Urgences Dakar</h3>
                    <p className="text-[11px] font-bold text-blue-700">Appel direct 24h/24 et 7j/7</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <a
                    href="tel:1515"
                    className="p-3 rounded-2xl bg-white border border-blue-200 hover:bg-blue-100 flex flex-col items-center justify-center text-center space-y-1 cursor-pointer transition-all shadow-xs"
                  >
                    <PhoneCall className="w-5 h-5 text-blue-600" />
                    <span className="text-xs font-black text-slate-900">SAMU NATIONAL</span>
                    <span className="text-[11px] font-extrabold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full">1515</span>
                  </a>

                  <a
                    href="tel:18"
                    className="p-3 rounded-2xl bg-white border border-rose-200 hover:bg-rose-100 flex flex-col items-center justify-center text-center space-y-1 cursor-pointer transition-all shadow-xs"
                  >
                    <PhoneCall className="w-5 h-5 text-rose-600" />
                    <span className="text-xs font-black text-slate-900">SAPEURS-POMPIERS</span>
                    <span className="text-[11px] font-extrabold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full">18</span>
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* ÉCRAN 10 — HISTORIQUE DES SIGNALEMENTS (ÉPURÉ SANS EMOJI) */}
          {/* ======================================================== */}
          {currentScreen === 'history' && (
            <div className="space-y-4 animate-in fade-in duration-200 pb-16">
              {/* Header Card */}
              <div className="bg-white p-4 rounded-3xl border border-purple-100 shadow-xs flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black text-slate-900">Mes signalements</h2>
                  <p className="text-xs font-semibold text-slate-500">
                    Suivi en temps réel de vos alertes transmises
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => playAudioRead(
                    `Vous avez ${reportsHistory.length} signalements enregistrés dans votre historique. Vous pouvez suivre leur statut d'intervention par les services municipaux.`,
                    `Am nga ${reportsHistory.length} yeete ba tay.`
                  )}
                  className="p-2.5 rounded-2xl bg-purple-100 text-[#6C2BD9] hover:bg-purple-200 cursor-pointer shadow-xs"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              {/* LIST OF USER REPORTS (NON CLIQUABLE, SANS EMOJIS, AVEC VRAIES ICÔNES LUCIDE) */}
              <div className="space-y-3">
                {reportsHistory.map((rep) => (
                  <div 
                    key={rep.id}
                    className="bg-white p-4 rounded-3xl border border-slate-200 shadow-xs space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-3 rounded-2xl shrink-0 shadow-xs ${
                          rep.status === 'traite' ? 'bg-emerald-100 text-emerald-700' :
                          rep.status === 'en_cours' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {rep.status === 'traite' ? (
                            <CheckCircle2 className="w-6 h-6" />
                          ) : rep.status === 'en_cours' ? (
                            <Clock className="w-6 h-6" />
                          ) : (
                            <ShieldAlert className="w-6 h-6" />
                          )}
                        </div>
                        <div>
                          <h3 className="text-sm font-black text-slate-900">
                            {rep.waterLevel}
                          </h3>
                          <p className="text-xs font-semibold text-slate-600 mt-0.5">
                            {rep.situation}
                          </p>
                        </div>
                      </div>

                      {/* Statut Badge sans émoji */}
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-black tracking-wide flex items-center space-x-1 shrink-0 ${
                        rep.status === 'traite' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' :
                        rep.status === 'en_cours' ? 'bg-amber-100 text-amber-800 border border-amber-200' : 'bg-red-100 text-red-800 border border-red-200'
                      }`}>
                        {rep.status === 'traite' ? (
                          <>
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            <span>TRAITÉ</span>
                          </>
                        ) : rep.status === 'en_cours' ? (
                          <>
                            <Clock className="w-3 h-3 text-amber-600" />
                            <span>EN COURS</span>
                          </>
                        ) : (
                          <>
                            <ShieldAlert className="w-3 h-3 text-red-600" />
                            <span>À VÉRIFIER</span>
                          </>
                        )}
                      </span>
                    </div>

                    {/* Bottom Info Strip with Lucide Icons */}
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 pt-2.5 border-t border-slate-100">
                      <div className="flex items-center space-x-1 truncate pr-2">
                        <MapPin className="w-3.5 h-3.5 text-[#6C2BD9] shrink-0" />
                        <span className="truncate">{rep.location}</span>
                      </div>
                      <div className="flex items-center space-x-1 shrink-0">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{rep.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* ÉCRAN 11 — NOTIFICATIONS                                  */}
          {/* ======================================================== */}
          {currentScreen === 'notifications' && (
            <div className="space-y-4 animate-in fade-in duration-200 pb-16">
              <div className="bg-white p-4 rounded-3xl border border-purple-100 shadow-xs flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black text-slate-900">Notifications</h2>
                  <p className="text-xs font-semibold text-slate-500">Alertes en temps réel</p>
                </div>
                <button
                  type="button"
                  onClick={() => playAudioRead(
                    "Centre de notifications. 3 nouvelles alertes enregistrées aujourd'hui.",
                    "Baatu alertes. Am nga 3 alertes tay."
                  )}
                  className="p-2.5 rounded-2xl bg-purple-100 text-[#6C2BD9] hover:bg-purple-200 cursor-pointer"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3">
                {[
                  {
                    id: 'notif-1',
                    type: 'danger',
                    icon: AlertTriangle,
                    title: '🔴 Alerte inondation Ouakam',
                    desc: 'Une zone proche de vous présente un risque d\'inondation élevé suite aux pluies.',
                    time: 'Il y a 10 min',
                    audioText: "Alerte inondation Ouakam : zone proche en risque élevé."
                  },
                  {
                    id: 'notif-2',
                    type: 'weather',
                    icon: CloudRain,
                    title: '🌧️ Fortes pluies prévues',
                    desc: 'Des pluies importantes sont attendues ce soir à Dakar. Prudence sur les routes.',
                    time: 'Il y a 35 min',
                    audioText: "Fortes pluies prévues ce soir à Dakar."
                  },
                  {
                    id: 'notif-3',
                    type: 'health',
                    icon: HeartPulse,
                    title: '🦟 Alerte santé & moustiques',
                    desc: 'Risque élevé de prolifération de larves de moustiques. Protégez-vous.',
                    time: 'Il y a 2h',
                    audioText: "Alerte santé : risque élevé de moustiques."
                  }
                ].map((notif) => {
                  const NIcon = notif.icon;
                  return (
                    <div key={notif.id} className="bg-white p-4 rounded-3xl border border-slate-200 shadow-xs space-y-2">
                      <div className="flex items-start space-x-3">
                        <div className="p-2.5 rounded-2xl bg-purple-100 text-[#6C2BD9] shrink-0">
                          <NIcon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <div className="text-xs font-black text-slate-900">{notif.title}</div>
                          <div className="text-xs text-slate-600 mt-0.5 leading-snug">{notif.desc}</div>
                          <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2">
                            <span>{notif.time}</span>
                            <button
                              type="button"
                              onClick={() => playAudioRead(notif.audioText)}
                              className="text-[#6C2BD9] font-bold hover:underline cursor-pointer flex items-center space-x-1"
                            >
                              <Volume2 className="w-3 h-3" />
                              <span>Écouter</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* ÉCRAN 12 — PROFIL & PARAMÈTRES                           */}
          {/* ======================================================== */}
          {currentScreen === 'profile' && (
            <div className="space-y-4 animate-in fade-in duration-200 pb-16">
              {/* User Avatar Card */}
              <div className="bg-white p-5 rounded-3xl border border-purple-100 shadow-xs flex items-center space-x-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6C2BD9] to-[#8B5CF6] text-white flex items-center justify-center font-black text-xl shadow-md ring-4 ring-purple-100">
                  {userName.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900">{userName}</h3>
                  <p className="text-xs font-bold text-[#6C2BD9]">{userPhone}</p>
                  <p className="text-[11px] text-slate-500 font-medium mt-0.5">📍 Zone principale : {userZone}</p>
                </div>
              </div>

              {/* Language Switcher Section */}
              <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-xs space-y-2">
                <div className="text-xs font-black uppercase text-slate-500 tracking-wider">
                  🌍 Langue de l'application
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setLanguage('fr')}
                    className={`py-3 rounded-2xl text-xs font-black border transition-all cursor-pointer flex items-center justify-center space-x-2 ${
                      language === 'fr' 
                        ? 'bg-[#6C2BD9] text-white border-[#6C2BD9] shadow-md' 
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    <span>🇫🇷 Français</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('wo')}
                    className={`py-3 rounded-2xl text-xs font-black border transition-all cursor-pointer flex items-center justify-center space-x-2 ${
                      language === 'wo' 
                        ? 'bg-[#6C2BD9] text-white border-[#6C2BD9] shadow-md' 
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    <span>🇸🇳 Wolof</span>
                  </button>
                </div>
              </div>

              {/* Settings Menu List */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-xs divide-y divide-slate-100 overflow-hidden">
                {[
                  { icon: Bell, label: 'Notifications', onClick: () => setCurrentScreen('notifications') },
                  { icon: History, label: 'Mes signalements', onClick: () => setCurrentScreen('history') },
                  { icon: Volume2, label: 'Préférences vocales (Lecture auto)', onClick: () => alert('Lecture vocale activée') },
                  { icon: MapPin, label: 'Ma zone habituelle (Ouakam)', onClick: () => alert('Zone par défaut : Ouakam') },
                  { icon: HelpCircle, label: 'Aide & Assistance 24/7', onClick: () => alert('Urgence Mairie Dakar : 1515') }
                ].map((item, idx) => {
                  const SIcon = item.icon;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={item.onClick}
                      className="w-full p-4 flex items-center justify-between text-left hover:bg-purple-50/50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center space-x-3">
                        <SIcon className="w-5 h-5 text-[#6C2BD9]" />
                        <span className="text-xs font-bold text-slate-800">{item.label}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </button>
                  );
                })}
              </div>

              {/* Logout Button */}
              <button
                type="button"
                onClick={() => {
                  setIsLoggedIn(false);
                  setCurrentScreen('auth');
                }}
                className="w-full py-4 rounded-2xl bg-red-50 hover:bg-red-100 text-red-600 font-black text-xs border border-red-200 transition-all cursor-pointer flex items-center justify-center space-x-2 shadow-xs"
              >
                <LogOut className="w-4 h-4" />
                <span>SE DÉCONNECTER</span>
              </button>
            </div>
          )}

        {/* MODALE DE DÉTAIL D'UNE ZONE À RISQUE */}
        {selectedRiskZoneModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl relative border-2 border-purple-200 animate-in zoom-in-95">
              <button
                type="button"
                onClick={() => setSelectedRiskZoneModal(null)}
                className="absolute right-4 top-4 p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <span className={`px-3 py-1 rounded-full text-white text-[10px] font-black inline-block ${
                  selectedRiskZoneModal.level === 'danger' ? 'bg-red-600' : selectedRiskZoneModal.level === 'vigilance' ? 'bg-amber-500' : 'bg-emerald-600'
                }`}>
                  {selectedRiskZoneModal.levelLabel}
                </span>
                <h3 className="text-xl font-black text-slate-900 leading-tight pt-1">
                  {selectedRiskZoneModal.name}
                </h3>
                <p className="text-xs font-bold text-slate-400">
                  {selectedRiskZoneModal.commune} • Mis à jour {selectedRiskZoneModal.updatedAgo}
                </p>
              </div>

              {/* Water Depth Box */}
              <div className="bg-blue-50 p-3.5 rounded-2xl border border-blue-200 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <Droplets className="w-6 h-6 text-blue-600" />
                  <div>
                    <div className="text-[10px] font-extrabold uppercase text-blue-800">Hauteur d'eau mesurée</div>
                    <div className="text-sm font-black text-blue-950">{selectedRiskZoneModal.waterDepth}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => playAudioRead(selectedRiskZoneModal.audioFr, selectedRiskZoneModal.audioWo)}
                  className="p-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              {/* Description */}
              <div className="space-y-1 text-xs">
                <div className="font-extrabold text-slate-900">Situation actuelle :</div>
                <p className="text-slate-600 font-medium leading-relaxed">
                  {selectedRiskZoneModal.description}
                </p>
              </div>

              {/* Precaution Recommendations */}
              <div className="space-y-1.5 text-xs">
                <div className="font-extrabold text-slate-900">Consignes de sécurité :</div>
                <div className="space-y-1 bg-slate-50 p-3 rounded-2xl border border-slate-200">
                  {selectedRiskZoneModal.recommendations.map((rec, rIdx) => (
                    <div key={rIdx} className="text-slate-700 font-semibold">{rec}</div>
                  ))}
                </div>
              </div>

              {/* Close Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedRiskZoneModal(null)}
                  className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs flex items-center justify-center space-x-2 shadow-lg cursor-pointer transition-all"
                >
                  <X className="w-4 h-4" />
                  <span>FERMER LA FENÊTRE</span>
                </button>
              </div>
            </div>
          </div>
        )}
        </main>

        {/* BOTTOM NAVIGATION BAR (5 TABS) */}
        {currentScreen !== 'splash' && currentScreen !== 'onboarding' && (
          <nav className="bg-white border-t border-purple-100/90 px-3 py-2 flex items-center justify-around shrink-0 shadow-lg z-40">
            {/* 1. ACCUEIL */}
            <button
              type="button"
              onClick={() => navigateToTab('home')}
              className={`flex flex-col items-center py-1 px-3 rounded-2xl transition-all cursor-pointer ${
                activeTab === 'home' ? 'text-[#6C2BD9] font-black scale-105' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="text-[10px] mt-0.5 font-bold">Accueil</span>
            </button>

            {/* 2. ZONES À RISQUE */}
            <button
              type="button"
              onClick={() => navigateToTab('zones')}
              className={`flex flex-col items-center py-1 px-3 rounded-2xl transition-all cursor-pointer ${
                activeTab === 'zones' ? 'text-[#6C2BD9] font-black scale-105' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <ShieldAlert className="w-5 h-5" />
              <span className="text-[10px] mt-0.5 font-bold">Zones</span>
            </button>

            {/* 3. SIGNALER (GROS BOUTON CENTRAL EN SURÉLÉVATION) */}
            <button
              type="button"
              onClick={() => navigateToTab('report')}
              className="flex flex-col items-center -mt-6 cursor-pointer group"
            >
              <div className="w-13 h-13 rounded-full bg-gradient-to-br from-[#6C2BD9] to-[#8B5CF6] text-white flex items-center justify-center shadow-xl ring-4 ring-white group-hover:scale-110 transition-transform">
                <MapPin className="w-6 h-6" />
              </div>
              <span className="text-[10px] mt-1 font-black text-[#6C2BD9]">Signaler</span>
            </button>

            {/* 4. SENSIBILISATION */}
            <button
              type="button"
              onClick={() => navigateToTab('info')}
              className={`flex flex-col items-center py-1 px-3 rounded-2xl transition-all cursor-pointer ${
                activeTab === 'info' ? 'text-[#6C2BD9] font-black scale-105' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <BookOpen className="w-5 h-5" />
              <span className="text-[10px] mt-0.5 font-bold">Sensibilisation</span>
            </button>

            {/* 5. PROFIL */}
            <button
              type="button"
              onClick={() => navigateToTab('profile')}
              className={`flex flex-col items-center py-1 px-3 rounded-2xl transition-all cursor-pointer ${
                activeTab === 'profile' ? 'text-[#6C2BD9] font-black scale-105' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <User className="w-5 h-5" />
              <span className="text-[10px] mt-0.5 font-bold">Profil</span>
            </button>
          </nav>
        )}

        {/* MODAL OVERLAY DÉTAILLÉE DU RISQUE POUR USERZONE */}
        {showRiskDetailModal && (() => {
          const currentRiskPct = getZoneRiskPercentage(userZone);
          const isHigh = currentRiskPct >= 80;
          const isMedium = currentRiskPct >= 50 && currentRiskPct < 80;
          const levelLabel = isHigh ? 'DANGER ÉLEVÉ' : (isMedium ? 'VIGILANCE MODÉRÉE' : 'RISQUE FAIBLE');
          const badgeBg = isHigh ? 'bg-rose-600' : (isMedium ? 'bg-amber-500' : 'bg-emerald-600');
          const borderTheme = isHigh ? 'border-rose-200 bg-rose-50/70' : (isMedium ? 'border-amber-200 bg-amber-50/70' : 'border-emerald-200 bg-emerald-50/70');
          const waterDepth = isHigh ? '35 cm à 50 cm d\'eau au sol' : (isMedium ? '10 cm à 25 cm d\'eau sur chaussée' : 'Niveau normal (0 à 5 cm)');
          const statusDesc = isHigh 
            ? `Inondation importante signalée dans les bas-bassins de ${userZone}. Circulation extrêmement difficile pour véhicules.`
            : (isMedium 
              ? `Accumulation d'eau par endroit sur les axes de ${userZone}. Ralentir et éviter les ruelles secondaires.`
              : `Secteur ${userZone} sous contrôle. Écoulement fluide sans débordement.`);

          return (
            <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 animate-in fade-in duration-200">
              <div className="bg-white w-full max-w-lg rounded-[32px] p-5 sm:p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom duration-300 text-left">
                
                {/* Modal Header */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`w-11 h-11 rounded-2xl ${badgeBg} text-white flex items-center justify-center shadow-md shrink-0`}>
                      <ShieldAlert className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">Analyse Détaillée du Risque</span>
                      <h3 className="text-lg font-black text-slate-900 leading-tight">{userZone}</h3>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowRiskDetailModal(false)}
                    className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Big Risk Indicator */}
                <div className={`p-4 rounded-2xl border ${borderTheme} space-y-3`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Indice Risque Inondation</span>
                      <div className="flex items-baseline space-x-2 mt-0.5">
                        <span className="text-4xl font-black text-slate-900 tracking-tight">{currentRiskPct}%</span>
                        <span className={`text-xs font-black px-2.5 py-0.5 rounded-full text-white ${badgeBg} uppercase`}>
                          {levelLabel}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => playAudioRead(
                        `Détail du risque d'inondation pour le secteur ${userZone}. Taux évalué à ${currentRiskPct} pourcent. ${statusDesc}`,
                        `Nga xam ndox am na ci ${userZone}. Risk bi ${currentRiskPct} percent la.`
                      )}
                      className="p-3 rounded-2xl bg-white text-[#6C2BD9] shadow-xs border border-slate-200 hover:bg-purple-50 cursor-pointer"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-3 rounded-full bg-slate-200/80 p-0.5 overflow-hidden">
                    <div className={`h-full rounded-full ${badgeBg} transition-all duration-500`} style={{ width: `${currentRiskPct}%` }} />
                  </div>

                  <div className="text-xs font-bold text-slate-800 flex items-center space-x-1.5 pt-1">
                    <Droplets className="w-4 h-4 text-sky-600" />
                    <span>Hauteur d'eau mesurée : <strong>{waterDepth}</strong></span>
                  </div>
                </div>

                {/* Description */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/70 space-y-1">
                  <span className="text-xs font-black uppercase text-slate-500 tracking-wider block">État de la situation</span>
                  <p className="text-xs font-bold text-slate-700 leading-relaxed">
                    {statusDesc}
                  </p>
                </div>

                {/* Safety Measures */}
                <div className="bg-purple-50/70 p-4 rounded-2xl border border-purple-200/80 space-y-2">
                  <span className="text-xs font-black uppercase text-[#6C2BD9] tracking-wider block flex items-center space-x-1">
                    <AlertTriangle className="w-4 h-4 text-[#6C2BD9]" />
                    <span>Consignes de sécurité recommandées</span>
                  </span>
                  <ul className="text-xs font-bold text-purple-950 space-y-1.5 list-disc list-inside">
                    <li>1. Éviter d'emprunter les bas-bassins et zones saturées de {userZone}</li>
                    <li>2. Couper les disjoncteurs électriques au sol si l'eau s'approche</li>
                    <li>3. Garder les enfants et les personnes âgées en sécurité au sec</li>
                  </ul>
                </div>

                {/* Emergency Contacts */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <a
                    href="tel:18"
                    className="p-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-center cursor-pointer font-black text-xs shadow-md transition-all flex items-center justify-center space-x-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span>18 Pompiers</span>
                  </a>
                  <a
                    href="tel:1515"
                    className="p-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-center cursor-pointer font-black text-xs shadow-md transition-all flex items-center justify-center space-x-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span>1515 SAMU</span>
                  </a>
                </div>

                {/* Close button */}
                <button
                  type="button"
                  onClick={() => setShowRiskDetailModal(false)}
                  className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs cursor-pointer shadow-lg transition-all mt-2"
                >
                  FERMER ET REVENIR À L'ACCUEIL
                </button>

              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
};

export default CitoyentUI;
