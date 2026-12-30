import { createSlice } from "@reduxjs/toolkit";

const DEMO_USERS = [
  { email: "admin@atelier.ma", password: "123", name: "Yassine Admin", role: "ADMIN" },
  { email: "tech@atelier.ma", password: "123", name: "Karim Tech", role: "TECHNICIEN" },
];

const readStoredUser = () => {
  try {
    if (typeof window === "undefined" || !window.localStorage) return null;
    const raw = window.localStorage.getItem("atelier_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const writeStoredUser = (user) => {
  try {
    if (typeof window === "undefined" || !window.localStorage) return;
    if (user) window.localStorage.setItem("atelier_user", JSON.stringify(user));
    else window.localStorage.removeItem("atelier_user");
  } catch {
    // Ignorer si indisponible
  }
};

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: readStoredUser(),
    error: null,
  },
  reducers: {
    login(state, action) {
      const { email, password } = action.payload;
      const found = DEMO_USERS.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );
      if (!found) {
        state.error = "Identifiants invalides.";
        return;
      }
      state.user = { email: found.email, name: found.name, role: found.role };
      state.error = null;
      writeStoredUser(state.user);
    },
    logout(state) {
      state.user = null;
      state.error = null;
      writeStoredUser(null);
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;