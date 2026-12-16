// src/context/AuthContext.tsx
import { authService } from "@/services/auth.service";
import type { User } from "@/types/user";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import { router } from "expo-router";
import React, { createContext, useContext, useEffect, useState } from "react";

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (token: string, user: User) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (user: User) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);



  useEffect(() => {
  const handleSuspension = async (notification: Notifications.Notification) => {
    const data = notification.request.content.data;

    if (data?.type === "account_status" && data?.is_active === false) {
      await AsyncStorage.removeItem("auth_token");
      await AsyncStorage.removeItem("auth_user");

      setUser(null);
      router.replace("/(auth)/login");
    }
  };

  const receivedListener =
    Notifications.addNotificationReceivedListener(handleSuspension);

  const responseListener =
    Notifications.addNotificationResponseReceivedListener((response) => {
      void handleSuspension(response.notification);
    });

  return () => {
    receivedListener.remove();
    responseListener.remove();
  };
}, []);



  useEffect(() => {
    const loadStorageData = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("auth_user");
        const token = await AsyncStorage.getItem("auth_token");

        if (storedUser && token) {
          setUser(JSON.parse(storedUser));
          
          // Verify token with backend
          try {
            const res = await authService.getProfile();
            setUser(res.user);
            await AsyncStorage.setItem("auth_user", JSON.stringify(res.user));
          } catch (error) {
            // Token invalid/expired
            await logout();
          }
        }
      } catch (e) {
        console.error("Failed to load auth state", e);
      } finally {
        setLoading(false);
      }
    };

    loadStorageData();
  }, []);

  const login = async (token: string, userData: User) => {
    await AsyncStorage.setItem("auth_token", token);
    await AsyncStorage.setItem("auth_user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (e) {
      // Ignore API errors during logout
    }
    await AsyncStorage.removeItem("auth_token");
    await AsyncStorage.removeItem("auth_user");
    setUser(null);
    router.replace("/(auth)/login");
  };

  const updateUser = async (updatedUser: User) => {
    setUser(updatedUser);
    await AsyncStorage.setItem("auth_user", JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
