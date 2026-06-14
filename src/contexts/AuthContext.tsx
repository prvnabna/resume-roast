import { createContext, useContext, useMemo, type ReactNode } from "react";

export interface CVPilotUser {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  isDemo?: boolean;
}

interface AuthContextValue {
  user: CVPilotUser | null;
  loading: boolean;
  isConfigured: boolean;
  signInWithGoogle: () => Promise<void>;
  continueInDemo: () => void;
  logout: () => Promise<void>;
  getIdToken: () => Promise<string | undefined>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const user: CVPilotUser = {
    uid: "guest-user",
    displayName: "Guest Pilot",
    email: "guest@cvpilot.ai",
    isDemo: true
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading: false,
      isConfigured: false,
      async signInWithGoogle() {
        return Promise.resolve();
      },
      continueInDemo() {},
      async logout() {
        return Promise.resolve();
      },
      async getIdToken() {
        return Promise.resolve(undefined);
      }
    }),
    []
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}

