// src/store/hooks/useSession.ts
"use client";

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setAuthState } from '../slices/authSlice';
import { RootState } from '../index';

export const useSession = () => {
    const dispatch = useDispatch();
    const { isAuthenticated } = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        // Check session only if not already authenticated in Redux
        if (!isAuthenticated) {
            const storedData = localStorage.getItem('userSession');
            if (storedData) {
                try {
                    const session = JSON.parse(storedData);
                    // Check for valid session
                    if (session.isAuthenticated && session.sessionExpiry > Date.now()) {
                        dispatch(setAuthState({
                            isAuthenticated: true,
                            user: session.user,
                            sessionExpiry: session.sessionExpiry,
                            status: 'succeeded',
                            error: null,
                        }));
                    } else {
                        // Session expired or invalid, clear it
                        localStorage.removeItem('userSession');
                    }
                } catch (error) {
                    console.error('Failed to parse user session from localStorage', error);
                    localStorage.removeItem('userSession');
                }
            }
        }
    }, [dispatch, isAuthenticated]);
};

export default useSession;