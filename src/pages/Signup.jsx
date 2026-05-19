import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Navigate } from 'react-router-dom';

const normalizeRoles = (userLike) => {
    const rawRoles = userLike?.role ?? userLike?.roles ?? userLike?.authorities ?? '';
    const roleList = Array.isArray(rawRoles) ? rawRoles : [rawRoles];

    return roleList
        .map((role) => {
            if (typeof role === 'string') return role;
            if (role && typeof role === 'object' && role.authority) return role.authority;
            return '';
        })
        .filter(Boolean)
        .map((role) => role.replace(/^ROLE_/, ''));
};

export default function Signup() {
    const { signupUser, user } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
        cnic: '',
        city: '',
        password: ''
    });

    // If already logged in, block them from signup page
    if (user) {
        const roles = normalizeRoles(user);
        if (roles.includes('ADMIN')) return <Navigate to="/admin-dashboard" replace />;
        if (roles.includes('EMPLOYEE')) return <Navigate to="/employee-dashboard" replace />;
        return <Navigate to="/dashboard" replace />;
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await signupUser(formData);
            alert('Signup successful! Please log in.');
            navigate('/login'); // Send them to login after registering
        } catch (err) {
            setError('Signup failed. Email or Username might exist.');
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto' }}>
            <h2>Create an Account</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input type="text" name="firstName" placeholder="First Name" onChange={handleChange} required />
                <input type="text" name="lastName" placeholder="Last Name" onChange={handleChange} required />
                <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
                <input type="text" name="phoneNumber" placeholder="Phone (e.g., 03001234567)" onChange={handleChange} required />
                <input type="text" name="cnic" placeholder="CNIC (e.g., 12345-1234567-1)" onChange={handleChange} required />
                <input type="text" name="city" placeholder="City" onChange={handleChange} required />
                <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
                
                <button type="submit" style={{ marginTop: '10px' }}>Sign Up</button>
            </form>
            
            <button onClick={() => navigate('/login')} style={{ marginTop: '20px', background: 'none', border: 'none', color: 'blue', cursor: 'pointer' }}>
                Already have an account? Log in
            </button>
        </div>
    );
}