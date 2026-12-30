import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiRequest } from "../../services/api";

const DEFAULT_PARTS = [
  { id: "p1", name: "Écran OLED", stock: 2, minStock: 3 },
  { id: "p2", name: "Batterie", stock: 10, minStock: 2 },
  { id: "p3", name: "Connecteur charge", stock: 1, minStock: 4 },
];

export const fetchParts = createAsyncThunk("parts/fetchAll", async (_, { rejectWithValue }) => {
  try {
    return await apiRequest("/pieces");
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

const partsSlice = createSlice({
  name: "parts",
  initialState: { items: DEFAULT_PARTS, status: "succeeded", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchParts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchParts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload?.length ? action.payload : DEFAULT_PARTS;
      })
      .addCase(fetchParts.rejected, (state) => {
        state.status = "succeeded";
        state.items = DEFAULT_PARTS;
      });
  },
});

export default partsSlice.reducer;