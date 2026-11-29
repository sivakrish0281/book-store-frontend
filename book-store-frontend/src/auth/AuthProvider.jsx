import { useState } from "react";
import AuthContext from "./authContext";

export default function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(null);

  const login = (userData) => setAccessToken(userData);

  const logout = () => setAccessToken(null);

  return (
    <AuthContext.Provider
      value={{
        accessToken,
        isAuthenticated: Boolean(accessToken),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}