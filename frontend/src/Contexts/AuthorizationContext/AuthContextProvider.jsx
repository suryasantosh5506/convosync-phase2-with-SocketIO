import React, { useContext, useState } from "react";
import AuthContext from "./AuthContext";

const AuthContextProvider = ({ children }) => {
  const [jwtToken, setJwtToken] = useState(localStorage.getItem("token") || "");

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null,
  );

  const login = (token, user) => {
    localStorage.setItem("token", token);
    localStorage.removeItem("user");
    localStorage.setItem("user", JSON.stringify(user));
    setJwtToken(token);
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setJwtToken("");
    setUser(null);
  };

  const isAuthenticated = jwtToken !== "";

  return (
    <AuthContext.Provider
      value={{
        jwtToken,
        user,
        setUser,
        login,
        logout,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
