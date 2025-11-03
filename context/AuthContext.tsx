// /context/AuthContext.tsx
import * as SecureStore from 'expo-secure-store';
import React, { createContext, useContext, useEffect, useReducer } from 'react';

export type User = {
    id: string;
    email: string;
    name: string;
};

type AuthState = {
    user: User | null;
    loading: boolean;
};

type AuthAction =
    | { type: 'RESTORE_TOKEN'; payload: User | null }
    | { type: 'SIGN_IN'; payload: User }
    | { type: 'SIGN_OUT' };

const initialState: AuthState = {
    user: null,
    loading: true, // ← commence en loading
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
    switch (action.type) {
        case 'RESTORE_TOKEN':
        return { user: action.payload, loading: false }; // ← toujours passer loading à false
        case 'SIGN_IN':
        return { user: action.payload, loading: false };
        case 'SIGN_OUT':
        return { user: null, loading: false };
        default:
        return state;
    }
}

const AuthContext = createContext<{
    state: AuthState;
    signIn: (email: string, password: string) => Promise<void>;
    signUp: (name: string, email: string, password: string) => Promise<void>;
    signOut: () => Promise<void>;
}>({
    state: initialState,
    signIn: async () => {},
    signUp: async () => {},
    signOut: async () => {},
});

const USER_KEY = 'auth-user';

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [state, dispatch] = useReducer(authReducer, initialState);

    useEffect(() => {
        let isMounted = true; // ← pour éviter les fuites de mémoire

        const restoreSession = async () => {
            try {
                const userJson = await SecureStore.getItemAsync(USER_KEY);
                if (isMounted) {
                    if (userJson) {
                        const user = JSON.parse(userJson);
                        dispatch({ type: 'RESTORE_TOKEN', payload: user });
                    } else {
                        dispatch({ type: 'RESTORE_TOKEN', payload: null });
                    }
                }
            } catch (error) {
                console.warn('Failed to restore session (non-fatal):', error);
                if (isMounted) {
                    dispatch({ type: 'RESTORE_TOKEN', payload: null });
                }
            }
        };

        restoreSession();

        return () => {
            isMounted = false; // ← cleanup
        };
    }, []);

    const signIn = async (email: string, password: string) => {
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            const mockUser: User = {
                id: 'user_123',
                email,
                name: email.split('@')[0],
            };
            await SecureStore.setItemAsync(USER_KEY, JSON.stringify(mockUser));
            dispatch({ type: 'SIGN_IN', payload: mockUser });
        } catch (error) {
            await SecureStore.deleteItemAsync(USER_KEY);
            throw error;
        }
    };

    const signUp = async (name: string, email: string, password: string) => {
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            const mockUser: User = { id: 'user_123', email, name };
            await SecureStore.setItemAsync(USER_KEY, JSON.stringify(mockUser));
            dispatch({ type: 'SIGN_IN', payload: mockUser });
        } catch (error) {
            await SecureStore.deleteItemAsync(USER_KEY);
            throw error;
        }
    };

    const signOut = async () => {
        await SecureStore.deleteItemAsync(USER_KEY);
        dispatch({ type: 'SIGN_OUT' });
    };

    return (
        <AuthContext.Provider value={{ state, signIn, signUp, signOut }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);