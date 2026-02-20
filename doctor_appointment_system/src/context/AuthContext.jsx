import React, { createContext, useContext, useState, useEffect } from 'react';
import API from '../api/axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            const savedUser = localStorage.getItem('appointment_user');
            if (savedUser) {
                try {
                    const { data } = await API.get('/auth/profile');
                    console.log('Session restored:', data);
                    const userData = { ...data, token: JSON.parse(savedUser).token };
                    setUser(userData);
                    localStorage.setItem('appointment_user', JSON.stringify(userData));
                } catch (error) {
                    console.error('Session expired or invalid:', error);
                    localStorage.removeItem('appointment_user');
                }
            }
            setLoading(false);
        };
        fetchProfile();
    }, []);

    const login = async (email, password) => {
        try {
            const { data } = await API.post('/auth/login', { email, password });
            console.log('Login successful:', data);
            setUser(data);
            localStorage.setItem('appointment_user', JSON.stringify(data));
            return data;
        } catch (error) {
            return null;
        }
    };

    const signup = async (userData) => {
        try {
            const { data } = await API.post('/auth/signup', userData);
            setUser(data);
            localStorage.setItem('appointment_user', JSON.stringify(data));
            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Registration failed'
            };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('appointment_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
