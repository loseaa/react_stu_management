import { createSlice } from "@reduxjs/toolkit";
export const stuSlice = createSlice({
  name: "student",
  initialState: {
    stuList: [],
  },
  reducers: {
    setStuList(state, action) {
      state.stuList = action.payload;
    },
    addStu(state, action) {
      state.stuList.push(action.payload);
    },
    delStu(state, action) {
      state.stuList = state.stuList.filter((stu) => stu.id !== action.payload);
    },
    updateStu(state, action) {
      const index = state.stuList.findIndex(
        (stu) => stu.id === action.payload.id
      );
      if (index !== -1) {
        state.stuList[index] = action.payload;
      }
    },
  },
});

export const { setStuList, addStu, delStu, updateStu } = stuSlice.actions;