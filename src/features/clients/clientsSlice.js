import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiRequest } from "../../services/api";

export const fetchClients = createAsyncThunk("clients/fetchAll", async (_, { rejectWithValue }) => {
  try {
    return await apiRequest("/clients");
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const createClient = createAsyncThunk("clients/create", async (payload, { rejectWithValue }) => {
  try {
    return await apiRequest("/clients", { method: "POST", body: JSON.stringify(payload) });
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const deleteClient = createAsyncThunk("clients/delete", async (id, { getState, rejectWithValue }) => {
  const role = getState().auth.user?.role;
  if (role !== "ADMIN") {
    return rejectWithValue("Règle métier : seul un ADMIN peut supprimer un client.");
  }
  try {
    await apiRequest(`/clients/${id}`, { method: "DELETE" });
    return id;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

const clientsSlice = createSlice({
  name: "clients",
  initialState: { items: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchClients.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchClients.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchClients.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(createClient.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(deleteClient.fulfilled, (state, action) => {
        state.items = state.items.filter((c) => c.id !== action.payload);
      });
  },
});

export default clientsSlice.reducer;
