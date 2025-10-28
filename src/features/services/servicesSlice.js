import { createSlice } from "@reduxjs/toolkit";
import { services } from "../../data/servicesData";

const servicesSlice = createSlice({
  name: "services",
  initialState: {
    items: services
  },
  reducers: {}
});

export default servicesSlice.reducer;
