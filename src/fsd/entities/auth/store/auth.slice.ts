import type { PayloadAction } from '@reduxjs/toolkit';
import { createAction, createSlice } from '@reduxjs/toolkit';
import { HYDRATE } from 'next-redux-wrapper';

interface AuthState {
  accessToken: string | null;
}

const initialState: AuthState = {
  accessToken: null
};

export const authSlice = createSlice({
  name: 'auth',

  initialState,

  reducers: {
    setAccessToken: (state, action: PayloadAction<string | null>) => {
      state.accessToken = action.payload || null;
    }
  },

  extraReducers: (builder) => {
    builder.addCase(createAction<{ auth: AuthState }>(HYDRATE), (state, action) => {
      state.accessToken = action.payload?.auth?.accessToken || null;
    });
  }
});

export const { setAccessToken } = authSlice.actions;

export const getAuthToken = (state: { auth: AuthState }) => state.auth.accessToken;
