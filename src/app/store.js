import { configureStore } from "@reduxjs/toolkit";
import materialsReducer from "../features/materials/materialsSlice";
import servicesReducer from "../features/services/servicesSlice";

export const store = configureStore({
  reducer: {
    materials: materialsReducer,
    services: servicesReducer,
  },
});
