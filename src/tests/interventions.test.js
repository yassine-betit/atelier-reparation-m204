import { describe, expect, it } from "vitest";
import {
  selectDashboardKpis,
  selectFilteredInterventions,
} from "../features/interventions/interventionsSelectors";
import authReducer, { login, logout } from "../features/auth/authSlice";

const mockState = {
  interventions: {
    items: [
      { id: "1", code: "INT-001", deviceName: "iPhone 13", clientName: "Ali", status: "EN_COURS", priority: "HAUTE", totalCost: 500 },
      { id: "2", code: "INT-002", deviceName: "PC Dell", clientName: "Sara", status: "TERMINEE", priority: "NORMALE", totalCost: 1200 },
    ],
  },
  parts: {
    items: [
      { id: "p1", name: "Écran OLED", stock: 2, minStock: 3 },
      { id: "p2", name: "Batterie", stock: 10, minStock: 2 },
    ],
  },
};

describe("Sélecteurs interventions & KPI", () => {
  it("1. filtre par recherche texte", () => {
    const res = selectFilteredInterventions(mockState, { q: "dell", status: "ALL", priority: "ALL" });
    expect(res).toHaveLength(1);
    expect(res[0].code).toBe("INT-002");
  });

  it("2. combine statut et priorité", () => {
    const res = selectFilteredInterventions(mockState, { q: "", status: "EN_COURS", priority: "HAUTE" });
    expect(res).toHaveLength(1);
    expect(res[0].id).toBe("1");
  });

  it("3. calcule les 4 KPI du tableau de bord", () => {
    const kpis = selectDashboardKpis(mockState);
    expect(kpis).toEqual({ total: 2, enCours: 1, chiffreAffaires: 1200, piecesCritiques: 1 });
  });
});

describe("Auth slice", () => {
  it("4. refuse des identifiants invalides", () => {
    const next = authReducer({ user: null, error: null }, login({ email: "x@y.com", password: "000" }));
    expect(next.user).toBeNull();
    expect(next.error).toBe("Identifiants invalides.");
  });

  it("5. connecte un compte ADMIN valide", () => {
    const next = authReducer({ user: null, error: null }, login({ email: "admin@atelier.ma", password: "123" }));
    expect(next.user?.role).toBe("ADMIN");
  });

  it("6. déconnecte proprement l'utilisateur", () => {
    const next = authReducer({ user: { role: "ADMIN" }, error: null }, logout());
    expect(next.user).toBeNull();
  });
});
