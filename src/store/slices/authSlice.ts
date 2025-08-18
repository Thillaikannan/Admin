import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserData {
    agencyName: string;
    contactEmail: string;
}

interface AuthState {
    user: UserData | null;
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
    isAuthenticated: boolean;
    sessionExpiry: number | null;
}

const initialState: AuthState = {
    user: null,
    status: 'idle',
    error: null,
    isAuthenticated: false,
    sessionExpiry: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        registerStart(state) {
            state.status = 'loading';
        },
        registerSuccess(state, action: PayloadAction<{ data: UserData }>) {
            state.status = 'succeeded';
            state.user = action.payload.data;
            state.isAuthenticated = true;
            state.sessionExpiry = Date.now() + 24 * 60 * 60 * 1000;
            localStorage.setItem('userSession', JSON.stringify({
                isAuthenticated: true,
                user: state.user,
                sessionExpiry: state.sessionExpiry,
            }));
        },
        registerFailure(state, action: PayloadAction<string>) {
            state.status = 'failed';
            state.error = action.payload;
            state.isAuthenticated = false;
            localStorage.removeItem('userSession');
        },
        loginStart(state) { // Added loginStart reducer
            state.status = 'loading';
        },
        loginSuccess(state, action: PayloadAction<{ data: UserData }>) { // Added loginSuccess reducer
            state.status = 'succeeded';
            state.user = action.payload.data;
            state.isAuthenticated = true;
            state.sessionExpiry = Date.now() + 24 * 60 * 60 * 1000;
            localStorage.setItem('userSession', JSON.stringify({
                isAuthenticated: true,
                user: state.user,
                sessionExpiry: state.sessionExpiry,
            }));
        },
        loginFailure(state, action: PayloadAction<string>) { // Added the missing loginFailure reducer
            state.status = 'failed';
            state.error = action.payload;
            state.isAuthenticated = false;
            localStorage.removeItem('userSession');
        },
        logout(state) {
            state.isAuthenticated = false;
            state.user = null;
            state.sessionExpiry = null;
            localStorage.removeItem('userSession');
        },
        setAuthState(state, action: PayloadAction<AuthState>) {
            state.isAuthenticated = action.payload.isAuthenticated;
            state.user = action.payload.user;
            state.sessionExpiry = action.payload.sessionExpiry;
        },
        resetAuthStatus(state) {
            state.status = 'idle';
            state.error = null;
        },
    },
});

export const {
    registerStart,
    registerSuccess,
    registerFailure,
    loginStart,
    loginSuccess,
    loginFailure,
    logout,
    setAuthState,
    resetAuthStatus
} = authSlice.actions;

export default authSlice.reducer;