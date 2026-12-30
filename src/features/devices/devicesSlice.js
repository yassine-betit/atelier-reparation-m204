import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiRequest } from "../../services/api";

export const fetchDevices = createAsyncThunk("devices/fetchAll", async (_, { rejectWithValue }) => {
  try {
    return await apiRequest("/appareils");
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

const devicesSlice = createSlice({
  name: "devices",
  initialState: { items: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDevices.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchDevices.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchDevices.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export default devicesSlice.reducer;
