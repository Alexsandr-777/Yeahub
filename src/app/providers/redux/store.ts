import { configureStore } from "@reduxjs/toolkit";

import { baseApi } from "@/shared/api/baseApi";

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefaultMidlleware) =>
    getDefaultMidlleware().concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
