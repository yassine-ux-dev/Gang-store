import { create } from "zustand";
import { persist } from "zustand/middleware";
import { API_URL } from "../constants/route";
import axios from "axios";

axios.defaults.withCredentials = true;

// Helper function to get cookie value
const getCookie = (name) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(";").shift();
  return null;
};

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null, // 🔥 ajouter token
      isAuthenticated: false,
      error: null,
      isLoading: false,
      isCheckingAuth: true,
      setAuth: (user, token) =>
        set({
          user,
          accessToken: token,
          isAuthenticated: true,
          error: null,
        }),

      signup: async (email, password, name, prenom) => {
        set({ isLoading: true, error: null });
        try {
          const response = await axios.post(`${API_URL}/signup`, {
            email: email.trim(),
            password: password.trim(),
            name: name.trim(),
            prenom: prenom.trim(),
          });

          if (response.status === 201) {
            set({
              user: response.data.user,
              accessToken: response.data.token, // 🔥 stocker token si renvoyé
              isAuthenticated: true,
              isLoading: false,
            });
            return { success: true };
          }
        } catch (error) {
          const errorMsg =
            error.response?.data?.message ||
            error.message ||
            "Registration failed";
          set({ error: errorMsg, isLoading: false });
          return { success: false, error: errorMsg };
        }
      },

      login: async (email, password) => {
        console.log("Login called with email:", email);
        set({ isLoading: true, error: null });
        try {
          const response = await axios.post(
            `${API_URL}/login`,
            { email, password },
            {
              headers: { "Content-Type": "application/json" },
              withCredentials: true,
            }
          );
          console.log("Login response:", response.data);
          console.log("Token from login:", response.data.token);

          // Extract token from cookies if not in response
          const token = response.data.token || getCookie("token");
          console.log("Final token:", token);

          set({
            user: response.data.user,
            accessToken: token, // 🔥 utiliser token de response ou cookie
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });

          return { success: true, user: response.data.user };
        } catch (error) {
          const errorMsg =
            error.response?.data?.message || error.message || "Login failed";
          console.log("Login error:", errorMsg);
          set({ error: errorMsg, isLoading: false });
          return { success: false, message: errorMsg };
        }
      },

      logout: async () => {
        try {
          await axios.post(`${API_URL}/logout`);
          set({
            user: null,
            accessToken: null, // 🔥 clear token
            isAuthenticated: false,
            error: null,
          });
        } catch (error) {
          console.error("Logout error:", error);
        }
      },

      checkAuth: async () => {
        console.log("checkAuth called, current user:", get().user);
        if (get().user) {
          console.log("User already exists, skipping checkAuth");
          set({ isCheckingAuth: false });
          return;
        }

        set({ isCheckingAuth: true, error: null });
        try {
          console.log("Making request to check-auth");
          const response = await axios.get(`${API_URL}/check-auth`, {
            withCredentials: true,
          });
          console.log("checkAuth response:", response.data);
          console.log("Token from response:", response.data.token);

          // Extract token from cookies if not in response
          const token = response.data.token || getCookie("token");
          console.log("Final token from checkAuth:", token);

          set({
            user: response.data.user,
            accessToken: token, // 🔥 utiliser token de response ou cookie
            isAuthenticated: true,
            isCheckingAuth: false,
          });
        } catch (error) {
          console.log(
            "checkAuth error:",
            error.response?.data || error.message
          );
          set({
            user: null,
            accessToken: null,
            isAuthenticated: false,
            isCheckingAuth: false,
            error: null,
          });
        }
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken, // 🔥 inclure token dans localStorage
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
