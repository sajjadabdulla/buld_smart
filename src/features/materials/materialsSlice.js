import { createSlice } from "@reduxjs/toolkit";
import { materials } from "../../data/materialsData";

const materialsSlice = createSlice({
  name: "materials",
  initialState: {
    items: materials
  },
  reducers: {}
});

export default materialsSlice.reducer;
