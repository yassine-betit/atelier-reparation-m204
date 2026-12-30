import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiRequest } from "../../services/api";

export const fetchInterventions = createAsyncThunk(
  "interventions/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      return await apiRequest("/interventions");
    } catch (err) {
      return rejectWithValue(err.message || "Serveur indisponible");
    }
  }
);

export const createIntervention = createAsyncThunk(
  "interventions/create",
  async (payload, { rejectWithValue }) => {
    if (payload.status === "TERMINEE" && (!payload.diagnostic || payload.diagnostic.trim().length < 10)) {
      return rejectWithValue("Règle métier : impossible de clôturer sans un diagnostic d'au moins 10 caractères.");
    }
    try {
      return await apiRequest("/interventions", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    } catch (err) {
      return rejectWithValue(err.message || "Création impossible");
    }
  }
);

export const deleteIntervention = createAsyncThunk(
  "interventions/delete",
  async (id, { getState, rejectWithValue }) => {
    const role = getState().auth.user?.role;
    if (role !== "ADMIN") {
      return rejectWithValue("Règle métier : seul un ADMIN peut supprimer une intervention.");
    }
    try {
      await apiRequest(`/interventions/${id}`, { method: "DELETE" });
      return id;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const interventionsSlice = createSlice({
  name: "interventions",
  initialState: {
    items: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchInterventions.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchInterventions.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchInterventions.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(createIntervention.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(deleteIntervention.fulfilled, (state, action) => {
        state.items = state.items.filter((i) => i.id !== action.payload);
      });
  },
});

export default interventionsSlice.reducer;
