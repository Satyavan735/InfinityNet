import { createContext, useContext } from "react";
export const AuthContext = createContext();
// Custom hook to use AuthContext
export const useAuth = () => {
  return useContext(AuthContext);
};
