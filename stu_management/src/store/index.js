import { configureStore, } from "@reduxjs/toolkit";

import {stuSlice} from './stuListSlice';

const store = configureStore({
  reducer: {
    student: stuSlice.reducer,
  },
});

export default store;

