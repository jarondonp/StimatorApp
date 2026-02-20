import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
    signInWithPopup,
    GoogleAuthProvider,
    signOut,
    onAuthStateChanged,
    signInAnonymously
} from 'firebase/auth';
import { auth } from '../config/firebase';

interface AuthContextType {
    user: User | null;
    loading: boolean;
    signInWithGoogle: () => Promise<void>;
    loginAsGuest: () => Promise<void>;
    loginAsMockSupervisor: () => void;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
            } else {
                // Check for mock session
                const isMock = localStorage.getItem('stimator_mock_session');
                if (isMock) {
                    setUser({
                        uid: 'supervisor-guest-123',
                        email: 'supervisor@guest.demo',
                        displayName: 'Supervisor Invitado',
                        isAnonymous: true
                    } as User);
                } else {
                    setUser(null);
                }
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const signInWithGoogle = async () => {
        const provider = new GoogleAuthProvider();
        try {
            await signInWithPopup(auth, provider);
        } catch (error) {
            console.error("Error signing in with Google:", error);
            throw error;
        }
    };

    const loginAsGuest = async () => {
        try {
            await signInAnonymously(auth);
        } catch (error) {
            console.error("Error signing in as guest:", error);
            throw error;
        }
    };

    const loginAsMockSupervisor = () => {
        const dummyUser = {
            uid: 'supervisor-guest-123',
            email: 'supervisor@guest.demo',
            displayName: 'Supervisor Invitado',
            isAnonymous: true
        } as User;
        setUser(dummyUser);
        localStorage.setItem('stimator_mock_session', 'true');
    };

    const logout = async () => {
        try {
            localStorage.removeItem('stimator_mock_session');
            await signOut(auth);
            setUser(null);
        } catch (error) {
            console.error("Error signing out:", error);
            throw error;
        }
    };

    const value = {
        user,
        loading,
        signInWithGoogle,
        loginAsGuest,
        loginAsMockSupervisor,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
