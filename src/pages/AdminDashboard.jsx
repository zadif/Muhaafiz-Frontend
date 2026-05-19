import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
    const { user, logout, signupEmployee } = useAuth();
    const navigate = useNavigate();
    const [message, setMessage] = useState({ text: '', type: '' });

    // The form data for creating an employee
    const [formData, setFormData] = useState({
        firstName: '', lastName: '', cnic: '', phoneNumber: '', email: '',
        role: 'EMPLOYEE', specialization: '', availabilityStatus: 'AVAILABLE', 
        loginIdentifier: '', password: '', branch: null
    });

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleCreateEmployee = async (e) => {
        e.preventDefault();
        try {
           const response= await signupEmployee(formData);
           console.log(response);
            setMessage({ text: 'Employee Created Successfully!', type: 'success' });
            // Clear form
            setFormData({ ...formData, firstName: '', lastName: '', cnic: '', phoneNumber: '', email: '', specialization: '', loginIdentifier: '', password: '' });
        } catch (err) {
            setMessage({ text: 'Failed to create employee. Email/Identifier might exist.', type: 'error' });
        }
    };

    return (
        <div className="app-shell">
            <header className="site-header">
                <div className="brand">Muhaafiz</div>
                <div className="nav-links">
                    <span className="pill">Admin</span>
                    <span className="muted">{user?.sub}</span>
                    <button
                        className="button secondary"
                        onClick={() => {
                            logout();
                            navigate('/login');
                        }}
                    >
                        Log out
                    </button>
                </div>
            </header>

            <main className="page">
                <section className="card dashboard-hero">
                    <span className="eyebrow">Admin control</span>
                    <h1>Operations workspace</h1>
                    <p className="lead">Create employee accounts and keep field teams ready.</p>
                </section>

                <section className="section">
                    <div className="section-header">
                        <h2>Create new employee</h2>
                        <p className="lead">Capture identity and specialization so the team can be dispatched quickly.</p>
                    </div>

                    <div className="card">
                        {message.text && (
                            <div className={`notice ${message.type === 'success' ? 'success' : 'error'}`}>
                                {message.text}
                            </div>
                        )}

                        <form onSubmit={handleCreateEmployee} className="form-grid">
                            <div className="form-row">
                                <label className="field">
                                    <span>First Name</span>
                                    <input
                                        className="input"
                                        type="text"
                                        name="firstName"
                                        placeholder="First name"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        required
                                    />
                                </label>
                                <label className="field">
                                    <span>Last Name</span>
                                    <input
                                        className="input"
                                        type="text"
                                        name="lastName"
                                        placeholder="Last name"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        required
                                    />
                                </label>
                            </div>
                            <label className="field">
                                <span>Email Address</span>
                                <input
                                    className="input"
                                    type="email"
                                    name="email"
                                    placeholder="name@email.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </label>
                            <div className="form-row">
                                <label className="field">
                                    <span>Phone Number</span>
                                    <input
                                        className="input"
                                        type="text"
                                        name="phoneNumber"
                                        placeholder="0300-1234567"
                                        value={formData.phoneNumber}
                                        onChange={handleChange}
                                        required
                                    />
                                </label>
                                <label className="field">
                                    <span>CNIC</span>
                                    <input
                                        className="input"
                                        type="text"
                                        name="cnic"
                                        placeholder="12345-1234567-1"
                                        value={formData.cnic}
                                        onChange={handleChange}
                                        required
                                    />
                                </label>
                            </div>
                            <label className="field">
                                <span>Specialization</span>
                                <select
                                    className="select"
                                    name="specialization"
                                    value={formData.specialization}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select specialization</option>
                                    <option value="DIVER">Diver</option>
                                    <option value="DRIVER">Driver</option>
                                    <option value="FIREFIGHTER">Firefighter</option>
                                    <option value="MEDIC">Medic</option>
                                    <option value="SAR_SPECIALIST">SAR Specialist</option>
                                </select>
                            </label>
                            <div className="form-row">
                                <label className="field">
                                    <span>Login Identifier</span>
                                    <input
                                        className="input"
                                        type="text"
                                        name="loginIdentifier"
                                        placeholder="username"
                                        value={formData.loginIdentifier}
                                        onChange={handleChange}
                                        required
                                    />
                                </label>
                                <label className="field">
                                    <span>Temporary Password</span>
                                    <input
                                        className="input"
                                        type="password"
                                        name="password"
                                        placeholder="Temp password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />
                                </label>
                            </div>

                            <button type="submit" className="button">Create employee</button>
                        </form>
                    </div>
                </section>
            </main>
        </div>
    );
}