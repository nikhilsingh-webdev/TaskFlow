import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const readSavedUser = () => {
  try {
    return JSON.parse(localStorage.getItem("tf_user"));
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  // Lazy initial value: refresh pe bhi user logged-in rahega
  const [user, setUser] = useState(readSavedUser);

  // data = { token, user } (loginUser ka response)
  const login = (data) => {
    localStorage.setItem("tf_token", data.token);
    localStorage.setItem("tf_user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem("tf_token");
    localStorage.removeItem("tf_user");
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);