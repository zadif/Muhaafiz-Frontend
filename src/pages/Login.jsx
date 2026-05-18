// src/pages/Login.jsx
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Navigate } from 'react-router-dom';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const { login, user } = useAuth();
    const navigate = useNavigate();

    // IF ALREADY LOGGED IN, TELEPORT TO DASHBOARD
    if (user) {
        return <Navigate to="/dashboard" replace />;
    }

  const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // Get the decoded user info from our updated login function
            const loggedInUser = await login(email, password);
            
            // Check their role and redirect accordingly
            if (loggedInUser.role === 'ADMIN' || loggedInUser.roles === 'ADMIN') {
                navigate('/admin-dashboard'); 
            } else {
                navigate('/dashboard'); 
            }

        } catch (err) {
            if (err.response && err.response.data) {
                setError(err.response.data); 
            } else {
                setError('Failed to connect to the server.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>Disaster Relief - Login</h2>
            
            {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <input 
                    type="text" 
                    placeholder="Email Address" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required 
                    style={{ padding: '10px' }}
                />
                <input 
                    type="password" 
                    placeholder="Password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                    style={{ padding: '10px' }}
                />
                
                <button 
                    type="submit" 
                    disabled={loading}
                    style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    {loading ? 'Logging in...' : 'Log In'}
                </button>
            </form>

            {/* ---> NEW CODE ADDED HERE <--- */}
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
                <span>Don't have an account? </span>
                <button 
                    onClick={() => navigate('/signup')} 
                    style={{ background: 'none', border: 'none', color: 'blue', cursor: 'pointer', textDecoration: 'underline' }}
                >
                    Sign up
                </button>
            </div>
            {/* ------------------------------- */}

        </div>
    );
}