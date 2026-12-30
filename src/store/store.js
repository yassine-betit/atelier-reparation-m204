import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import clientsReducer from "../features/clients/clientsSlice";
import devicesReducer from "../features/devices/devicesSlice";
import interventionsReducer from "../features/interventions/interventionsSlice";
import partsReducer from "../features/parts/partsSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    clients: clientsReducer,
    devices: devicesReducer,
    interventions: interventionsReducer,
    parts: partsReducer,
  },
});
