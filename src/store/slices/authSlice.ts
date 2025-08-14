import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  registrationData: any | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: AuthState = {
  registrationData: null,
  status: 'idle',
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    registerStart(state) {
      state.status = 'loading';
    },
    registerSuccess(state, action: PayloadAction<any>) {
      state.status = 'succeeded';
      state.registrationData = action.payload;
    },
    registerFailure(state, action: PayloadAction<string>) {
      state.status = 'failed';
      state.error = action.payload;
    },
    resetAuthStatus(state) {
      state.status = 'idle';
      state.error = null;
    },
  },
});

export const { registerStart, registerSuccess, registerFailure, resetAuthStatus } = authSlice.actions;

export default authSlice.reducer;

