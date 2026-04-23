import React, { createContext, useContext, useEffect, useState } from "react";
import {
  loginUser,
  registerUser,
  getUserById,
  checkUsernameExists,
} from "../service/authApi";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const hash = (pass) => btoa(pass);


  const login = async ({ email, password }) => {
    const res = await loginUser(email, hash(password));
    if (res.data.length === 0) throw new Error("Invalid credentials");

    const user = res.data[0];
    localStorage.setItem("userId", user.id);
    setUser(user);
  };


  const register = async (data) => {
    const exists = await checkUsernameExists(data.username);
    if (exists.data.length > 0) throw new Error("Username exists");

    await registerUser({ 
      ...data,
      password: hash(data.password),
      avatar: `https://i.pravatar.cc/150?u=${data.email}`,
      createdAt: new Date().toISOString(),
    });
  };


  const logout = () => {
    localStorage.removeItem("userId");
    setUser(null);
  };


  const fetchCurrentUser = async () => {
    const id = localStorage.getItem("userId");
    if (!id) return setIsLoading(false);

    try {
      const res = await getUserById(id);
      setUser(res.data);
    } catch {
      logout();
    } finally {
      setIsLoading(false);
    }
  };

  const isAuthenticated = () => !!user;

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}