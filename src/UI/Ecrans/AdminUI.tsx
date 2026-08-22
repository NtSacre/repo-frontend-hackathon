import { useState } from 'react';
import { Menu } from 'lucide-react';
import Accueil from '../Composants/Admin/Accueil';
import Categorie from '../Composants/Admin/Categorie';
import Logs from '../Composants/Admin/logs';
import Sidebar from '../Composants/Admin/sideBar';


export type Onglet = 'accueil' | 'categories' | 'logs' | 'signalement';
 
const titres: Record<Onglet, string> = {
  accueil: 'Accueil',
  categories: 'categories',
  logs: 'Logs',
  signalement: 'Signalements',
};
 
export default function AdminUI() {
  const [ongletActif, setOngletActif] = useState<Onglet>('accueil');
  const [sidebarOuverte, setSidebarOuverte] = useState(false);
 
  const renderContenu = () => {
    switch (ongletActif) {
      case 'accueil':
        return <Accueil />;
      case 'categories':
        return <Categorie />;
      case 'logs':
        return <Logs />;
      case 'signalement':
        return <Accueil />;
      default:
        return <Accueil />;
    }
  };
 
  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#f5f5f6]">
      <Sidebar
        ongletActif={ongletActif}
        setOngletActif={setOngletActif}
        isOpen={sidebarOuverte}
        onClose={() => setSidebarOuverte(false)}
      />
 
      <main className="flex-1 overflow-y-auto">
        {/* En-tête de section */}
        <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-black/5 bg-[#f5f5f6]/80 px-4 py-5 backdrop-blur-sm sm:px-8">
          <button
            onClick={() => setSidebarOuverte(true)}
            className="rounded-lg p-1.5 text-[#141414] hover:bg-black/5 md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="text-xl font-semibold text-[#141414]">
            {titres[ongletActif]}
          </h1>
        </header>
 
        <div className="p-4 sm:p-8">{renderContenu()}</div>
      </main>
    </div>
  );
}