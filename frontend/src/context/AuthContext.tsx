import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode
} from "react";

/* User shape (mirrors DB schema) */
export interface User {
  uid: number;
  username: string;
  email?: string;
  verified: boolean;
}

interface AuthContextType { /*Auth context values*/
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => { /*Auth hook*/
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children
}) => {
  const [user, setUser] = useState<User | null>(null);

  /* Restore user session from localStorage */
  useEffect(() => {
    const storedUser = localStorage.getItem("marketplace_user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Failed to parse user from local storage", error);
        localStorage.removeItem("marketplace_user");
      }
    }
  }, []);

  const login = (userData: User) => { /*Save user + persist*/
    setUser(userData);
    localStorage.setItem("marketplace_user", JSON.stringify(userData));
  };

  const logout = () => { /*Clear user + storage*/
    setUser(null);
    localStorage.removeItem("marketplace_user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user /*Boolean form*/
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
