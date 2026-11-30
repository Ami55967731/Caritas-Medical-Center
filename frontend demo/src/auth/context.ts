import { createContext } from "react";
import type { Role, User } from "../api/types";

export interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (credentials: {
    email: string;
    password: string;
    role: Role;
  }) => Promise<User>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
