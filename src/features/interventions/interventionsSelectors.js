import { createSelector } from "@reduxjs/toolkit";

export const selectInterventionsState = (state) => state.interventions;
export const selectAllInterventions = (state) => state.interventions.items;
export const selectParts = (state) => state.parts.items;

export const selectFilteredInterventions = createSelector(
  [selectAllInterventions, (_, filters) => filters],
  (items, { q = "", status = "ALL", priority = "ALL" }) => {
    const query = q.trim().toLowerCase();
    return items.filter((item) => {
      const matchQuery =
        !query ||
        item.code?.toLowerCase().includes(query) ||
        item.deviceName?.toLowerCase().includes(query) ||
        item.clientName?.toLowerCase().includes(query);
      const matchStatus = status === "ALL" || item.status === status;
      const matchPriority = priority === "ALL" || item.priority === priority;
      return matchQuery && matchStatus && matchPriority;
    });
  }
);

export const selectDashboardKpis = createSelector(
  [selectAllInterventions, selectParts],
  (interventions, parts) => {
    const total = interventions.length;
    const enCours = interventions.filter((i) => i.status === "EN_COURS").length;
    const chiffreAffaires = interventions
      .filter((i) => i.status === "TERMINEE")
      .reduce((acc, i) => acc + Number(i.totalCost || 0), 0);
    const piecesCritiques = parts.filter((p) => Number(p.stock) <= Number(p.minStock)).length;
    return { total, enCours, chiffreAffaires, piecesCritiques };
  }
);
