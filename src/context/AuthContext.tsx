
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  login as loginRequest,
  logout as logoutRequest,
  refreshAccessToken,
  type LoginResponse,
} from "../services/authService";

import { setAccessToken } from "../services/api";

interface AuthContextType {
  user: LoginResponse | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Prevent duplicate refresh requests during React StrictMode initialization.
let sessionRestorePromise: Promise<LoginResponse | null> | null = null;

function restoreSession(): Promise<LoginResponse | null> {
  if (!sessionRestorePromise) {
    sessionRestorePromise = refreshAccessToken().catch(() => null);
  }

  return sessionRestorePromise;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<LoginResponse | null>(null);
  const [accessToken, setAccessTokenState] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Update React state and the Axios token together.
  const updateAccessToken = (token: string | null) => {
    setAccessToken(token);
    setAccessTokenState(token);
  };

  // Restore the session when the application starts.
  useEffect(() => {
    let isMounted = true;

    restoreSession()
      .then((response) => {
        if (!isMounted) {
          return;
        }

        if (response) {
          setUser(response);
          updateAccessToken(response.accessToken);
        } else {
          updateAccessToken(null);
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const login = async (username: string, password: string) => {
    setIsLoading(true);

    try {
      const response = await loginRequest({ username, password });

      setUser(response);
      updateAccessToken(response.accessToken);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await logoutRequest();
    } finally {
      setUser(null);
      updateAccessToken(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isAuthenticated: Boolean(accessToken),
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
