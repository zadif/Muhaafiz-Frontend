// src/pages/Login.jsx
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Navigate, Link } from 'react-router-dom';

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
        .map((role) => role.replace(/^ROLE_/, '').toUpperCase());
};

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const { login, user } = useAuth();
    const navigate = useNavigate();

   // IF ALREADY LOGGED IN, TELEPORT TO THE CORRECT DASHBOARD
    if (user) {
        const roles = normalizeRoles(user);
        if (roles.includes('ADMIN')) {
            return <Navigate to="/admin-dashboard" replace />;
        }
        if (roles.includes('EMPLOYEE')) {
            return <Navigate to="/employee-dashboard" replace />;
        }
        return <Navigate to="/dashboard" replace />;
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const loggedInUser = await login(email, password);
            const roles = normalizeRoles(loggedInUser);

            if (roles.includes('ADMIN')) {
                navigate('/admin-dashboard');
            } else if (roles.includes('EMPLOYEE')) {
                navigate('/employee-dashboard');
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
        <div className="app-shell">
            <header className="site-header">
                <div className="brand">Muhaafiz</div>
                <nav className="nav-links">
                    <Link className="text-link" to="/">Home</Link>
                    <Link className="button secondary" to="/signup">Create account</Link>
                </nav>
            </header>

            <main className="page auth-layout">
                <section className="card form-card">
                    <span className="eyebrow">Welcome back</span>
                    <h2>Sign in to Muhaafiz</h2>
                    <p className="muted">Access mission updates and coordination tools.</p>

                    {error && <div className="notice error">{error}</div>}

                    <form onSubmit={handleSubmit} className="form-grid">
                        <label className="field">
                            <span>Email or Login Identifier</span>
                            <input
                                className="input"
                                type="text"
                                placeholder="meeraaf or meeraaf@gmail.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </label>
                        <label className="field">
                            <span>Password</span>
                            <input
                                className="input"
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </label>

                        <button type="submit" disabled={loading} className="button">
                            {loading ? 'Logging in...' : 'Log in'}
                        </button>
                    </form>

                    <div className="form-footer">
                        <span className="muted">New to Muhaafiz?</span>
                        <button
                            type="button"
                            className="button ghost"
                            onClick={() => navigate('/signup')}
                        >
                            Request access
                        </button>
                    </div>
                </section>

                <aside className="card muted">
                    <p className="eyebrow">Disaster readiness</p>
                    <h3>Keep every responder in sync</h3>
                    <p className="muted">
                        Sign in to view mission assignments, availability status, and community updates in a calm,
                        centralized space.
                    </p>
                    <div className="visual-list">
                        <div className="visual-item">
                            <div>
                                <div className="pill">Assignments</div>
                                <p><strong>Mission clarity</strong></p>
                                <p className="muted">Know where to be and what to do.</p>
                            </div>
                            <span className="tag">Live</span>
                        </div>
                        <div className="visual-item">
                            <div>
                                <div className="pill">Readiness</div>
                                <p><strong>Status checks</strong></p>
                                <p className="muted">Availability and specialization at a glance.</p>
                            </div>
                            <span className="tag">Team</span>
                        </div>
                    </div>
                </aside>
            </main>
        </div>
    );
}