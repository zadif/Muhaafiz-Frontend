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
        <div className="app-shell">
            <header className="site-header">
                <div className="brand">Muhaafiz</div>
                <nav className="nav-links">
                    <Link className="text-link" to="/">Home</Link>
                    <Link className="button secondary" to="/login">Sign in</Link>
                </nav>
            </header>

            <main className="page auth-layout">
                <section className="card form-card">
                    <span className="eyebrow">Create account</span>
                    <h2>Join the relief network</h2>
                    <p className="muted">Your details help us verify and coordinate faster during missions.</p>

                    {error && <div className="notice error">{error}</div>}

                    <form onSubmit={handleSubmit} className="form-grid">
                        <div className="form-row">
                            <label className="field">
                                <span>First Name</span>
                                <input className="input" type="text" name="firstName" placeholder="First name" onChange={handleChange} required />
                            </label>
                            <label className="field">
                                <span>Last Name</span>
                                <input className="input" type="text" name="lastName" placeholder="Last name" onChange={handleChange} required />
                            </label>
                        </div>
                        <label className="field">
                            <span>Email</span>
                            <input className="input" type="email" name="email" placeholder="name@email.com" onChange={handleChange} required />
                        </label>
                        <div className="form-row">
                            <label className="field">
                                <span>Phone</span>
                                <input className="input" type="text" name="phoneNumber" placeholder="0300-1234567" onChange={handleChange} required />
                            </label>
                            <label className="field">
                                <span>CNIC</span>
                                <input className="input" type="text" name="cnic" placeholder="12345-1234567-1" onChange={handleChange} required />
                            </label>
                        </div>
                        <label className="field">
                            <span>City</span>
                            <input className="input" type="text" name="city" placeholder="Your city" onChange={handleChange} required />
                        </label>
                        <label className="field">
                            <span>Password</span>
                            <input className="input" type="password" name="password" placeholder="Create a password" onChange={handleChange} required />
                        </label>

                        <button className="button" type="submit">Create account</button>
                    </form>

                    <div className="form-footer">
                        <span className="muted">Already have an account?</span>
                        <button
                            type="button"
                            className="button ghost"
                            onClick={() => navigate('/login')}
                        >
                            Sign in
                        </button>
                    </div>
                </section>

                <aside className="card muted">
                    <p className="eyebrow">Why it matters</p>
                    <h3>Trusted information builds faster response</h3>
                    <p className="muted">
                        Verified profiles help match teams to missions, keeping relief efforts focused and timely.
                    </p>
                    <div className="visual-list">
                        <div className="visual-item">
                            <div>
                                <div className="pill">Verified</div>
                                <p><strong>Clear identity</strong></p>
                                <p className="muted">Accurate information helps dispatch teams faster.</p>
                            </div>
                            <span className="tag">Safety</span>
                        </div>
                        <div className="visual-item">
                            <div>
                                <div className="pill">Prepared</div>
                                <p><strong>Better coordination</strong></p>
                                <p className="muted">Connect requests to the right responders.</p>
                            </div>
                            <span className="tag">Response</span>
                        </div>
                    </div>
                </aside>
            </main>
        </div>
    );
}