// src/context/AuthContext.jsx
import { createContext, useState, useEffect, useContext } from 'react';
import { jwtDecode } from 'jwt-decode';
import api from '../api/axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const decoded = jwtDecode(token);
                // Check if token expired
                if (decoded.exp * 1000 < Date.now()) {
                    logout();
                } else {
                    setUser(decoded); 
                }
            } catch (err) {
                logout();
            }
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        const response = await api.post('/public/login', { email, password });
        const token = response.data; // Backend returns plain text token
        
        localStorage.setItem('token', token);
       const decoded = jwtDecode(token);
        setUser(decoded);
         return decoded;
    };
// SIGNUP ACTION (Employee - Admin Only)
    const signupEmployee = async (employeeData) => {
        // Our Axios interceptor will automatically attach the Admin's JWT token here!
        const response = await api.post('/api/employee/create', employeeData);
        return response.data;
    };
    const signupUser = async (userData) => {
        // userData must have: firstName, lastName, email, phoneNumber, cnic, city, password
        await api.post('/public/userSignup', userData);
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    if (loading) return <div>Loading Application...</div>;

    return (
     <AuthContext.Provider value={{ user, login, signupUser, signupEmployee, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);