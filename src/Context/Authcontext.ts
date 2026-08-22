import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  createElement,
} from 'react';
// Use Vite's import.meta.env for environment variables
const API_URL = (import.meta as any).env.VITE_API_URL || 'http://localhost:3001';

interface AdminInfo {
  id: number | string;
  nomUtilisateur: string;
}

interface LoginResponse {
  access_token: string;
  admin: AdminInfo;
}

interface AuthContextType {
  admin: AdminInfo | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (nomUtilisateur: string, motDePasse: string) => Promise<void>;
  logout: () => void;
}

const TOKEN_KEY = 'admin_token';
const ADMIN_KEY = 'admin_info';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminInfo | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Restaure la session depuis le localStorage au chargement
  useEffect(() => {
    const storedToken = localStorage.getItem(TOKEN_KEY);
    const storedAdmin = localStorage.getItem(ADMIN_KEY);

    if (storedToken && storedAdmin) {
      setToken(storedToken);
      setAdmin(JSON.parse(storedAdmin));
    }
    setLoading(false);
  }, []);

  const login = async (nomUtilisateur: string, motDePasse: string) => {
    const res = await fetch(`${API_URL}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nomUtilisateur, motDePasse }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => null);
      throw new Error(data?.message || 'Nom utilisateur ou mot de passe incorrect');
    }

    const data: LoginResponse = await res.json();

    localStorage.setItem(TOKEN_KEY, data.access_token);
    localStorage.setItem(ADMIN_KEY, JSON.stringify(data.admin));

    setToken(data.access_token);
    setAdmin(data.admin);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ADMIN_KEY);
    setToken(null);
    setAdmin(null);
  };

  const value: AuthContextType = {
    admin,
    token,
    isAuthenticated: !!token,
    loading,
    login,
    logout,
  };

  return createElement(AuthContext.Provider, { value }, children);
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth doit etre utilise a l\'interieur de <AuthProvider>');
  }
  return ctx;
}