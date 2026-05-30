import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
    const { user, logout, signupEmployee } = useAuth();
    const navigate = useNavigate();
    const [message, setMessage] = useState({ text: '', type: '' });
    const [activeTab, setActiveTab] = useState('dashboard');

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        cnic: '',
        phoneNumber: '',
        email: '',
        role: 'EMPLOYEE',
        specialization: '',
        availabilityStatus: 'AVAILABLE',
        loginIdentifier: '',
        password: '',
        branch: null
    });

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleCreateEmployee = async (e) => {
        e.preventDefault();
        try {
            await signupEmployee(formData);
            setMessage({ text: 'Employee Created Successfully!', type: 'success' });
            setFormData({
                ...formData,
                firstName: '',
                lastName: '',
                cnic: '',
                phoneNumber: '',
                email: '',
                specialization: '',
                loginIdentifier: '',
                password: ''
            });
        } catch (err) {
            setMessage({ text: 'Failed to create employee. Email/Identifier might exist.', type: 'error' });
        }
    };

    return (
        <div className="admin-shell">
            <aside className="admin-sidebar">
                <div className="admin-brand">
                    <div className="admin-brand-icon">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
                    </div>
                    <div>
                        <h1>Muhafiz Portal</h1>
                        <p>Command Center</p>
                    </div>
                </div>

                <nav className="admin-nav">
                    <button type="button" className={`admin-nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
                        <span className="material-symbols-outlined">dashboard</span>
                        Dashboard
                    </button>
                    <button type="button" className={`admin-nav-item ${activeTab === 'employee-management' ? 'active' : ''}`} onClick={() => setActiveTab('employee-management')}>
                        <span className="material-symbols-outlined">group</span>
                        Employee Management
                    </button>
                    <button type="button" className={`admin-nav-item ${activeTab === 'add-employee' ? 'active' : ''}`} onClick={() => setActiveTab('add-employee')}>
                        <span className="material-symbols-outlined">person_add</span>
                        Add Employee
                    </button>
                    <button type="button" className="admin-nav-item">
                        <span className="material-symbols-outlined">emergency</span>
                        Help Requests
                    </button>
                    <button type="button" className="admin-nav-item">
                        <span className="material-symbols-outlined">crisis_alert</span>
                        Missions
                    </button>
                    <button type="button" className="admin-nav-item">
                        <span className="material-symbols-outlined">inventory_2</span>
                        Logistics
                    </button>
                    <button type="button" className="admin-nav-item">
                        <span className="material-symbols-outlined">payments</span>
                        Compensations
                    </button>
                    <button type="button" className="admin-nav-item">
                        <span className="material-symbols-outlined">handshake</span>
                        NGOs
                    </button>
                </nav>

                <div className="admin-profile">
                    <div className="admin-avatar">AC</div>
                    <div>
                        <p className="admin-profile-name">Admin Chief</p>
                        <p className="admin-profile-meta">{user?.sub || 'Sector 07'}</p>
                    </div>
                </div>
            </aside>

            <div className="admin-main">
                <header className="admin-topbar">
                    <div className="admin-topbar-actions ml-auto">
                        <button className="admin-icon-button" type="button">
                            <span className="material-symbols-outlined">notifications</span>
                            <span className="admin-dot" aria-hidden="true"></span>
                        </button>
                        <button className="admin-icon-button" type="button">
                            <span className="material-symbols-outlined">account_circle</span>
                        </button>
                        <div className="admin-divider" aria-hidden="true"></div>
                        <div className="admin-secure">
                            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
                            <span>ENCRYPTED LINE</span>
                        </div>
                        <button
                            className="admin-button ghost"
                            type="button"
                            onClick={() => {
                                logout();
                                navigate('/login');
                            }}
                        >
                            Log out
                        </button>
                    </div>
                </header>

                <div className="admin-content">
                    {activeTab === 'dashboard' && (
                        <>
                            <div className="admin-header">
                                <div>
                                    <h2>Command Dashboard</h2>
                                    <p>Real-time oversight of regional relief operations.</p>
                                </div>
                                <div className="admin-actions">
                                    <button className="admin-button subtle" type="button">
                                        <span className="material-symbols-outlined">download</span>
                                        Export Report
                                    </button>
                                    <button className="admin-button primary" type="button">
                                        <span className="material-symbols-outlined">add</span>
                                        Deploy Rapid Response
                                    </button>
                                </div>
                            </div>

                            <section className="admin-metrics">
                                <div className="metric-card danger">
                                    <div className="metric-header">
                                        <div className="metric-icon">
                                            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>emergency</span>
                                        </div>
                                        <span className="metric-trend">+12% vs last hr</span>
                                    </div>
                                    <p>Pending Help Requests</p>
                                    <h3>124</h3>
                                    <div className="metric-progress"><span style={{ width: '72%' }}></span></div>
                                </div>

                                <div className="metric-card primary">
                                    <div className="metric-header">
                                        <div className="metric-icon">
                                            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>crisis_alert</span>
                                        </div>
                                        <span className="metric-trend">Steady</span>
                                    </div>
                                    <p>Active Missions</p>
                                    <h3>18</h3>
                                    <div className="metric-progress"><span style={{ width: '50%' }}></span></div>
                                </div>

                                <div className="metric-card secondary">
                                    <div className="metric-header">
                                        <div className="metric-icon">
                                            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>group</span>
                                        </div>
                                        <span className="metric-trend">85% Utilized</span>
                                    </div>
                                    <p>Available Crew</p>
                                    <h3>42</h3>
                                    <div className="metric-progress"><span style={{ width: '80%' }}></span></div>
                                </div>

                                <div className="metric-card warm">
                                    <div className="metric-header">
                                        <div className="metric-icon">
                                            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
                                        </div>
                                        <span className="metric-trend">-3 Reviewing</span>
                                    </div>
                                    <p>Pending Compensations</p>
                                    <h3>8</h3>
                                    <div className="metric-progress"><span style={{ width: '24%' }}></span></div>
                                </div>
                            </section>

                            <section className="admin-charts">
                                <div className="admin-card chart-card">
                                    <div className="chart-header">
                                        <div>
                                            <h4>Requests by Status</h4>
                                            <p>Distribution across operational pipeline</p>
                                        </div>
                                        <div className="chart-toggle">
                                            <button className="active" type="button">24H</button>
                                            <button type="button">7D</button>
                                        </div>
                                    </div>
                                    <div className="bar-chart">
                                        <div className="bar-group">
                                            <div className="bar pending" style={{ height: '124px' }}></div>
                                            <span>Pending</span>
                                        </div>
                                        <div className="bar-group">
                                            <div className="bar primary" style={{ height: '88px' }}></div>
                                            <span>In Progress</span>
                                        </div>
                                        <div className="bar-group">
                                            <div className="bar success" style={{ height: '180px' }}></div>
                                            <span>Resolved</span>
                                        </div>
                                        <div className="bar-group">
                                            <div className="bar muted" style={{ height: '32px' }}></div>
                                            <span>Denied</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="admin-card chart-card">
                                    <h4>Requests by Urgency</h4>
                                    <p>Priority breakdown of triage</p>
                                    <div className="donut-wrap">
                                        <div className="donut">
                                            <div className="donut-center">
                                                <span className="donut-total">360</span>
                                                <span className="donut-label">Total</span>
                                            </div>
                                        </div>
                                        <div className="donut-legend">
                                            <div><span className="legend-dot danger"></span>Critical (15%)</div>
                                            <div><span className="legend-dot primary"></span>High (30%)</div>
                                            <div><span className="legend-dot secondary"></span>Medium (30%)</div>
                                            <div><span className="legend-dot muted"></span>Low (25%)</div>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </>
                    )}

                    {activeTab === 'employee-management' && (
                        <div className="emp-directory-shell">
                            <div className="emp-directory-header">
                                <div>
                                    <h2>Employee Directory</h2>
                                    <p style={{ margin: 0, color: 'var(--admin-muted)' }}>Manage active response personnel across all regional branches.</p>
                                </div>
                                <div className="emp-filters">
                                    <div className="emp-filter-group">
                                        <label>Specialization:</label>
                                        <select>
                                            <option>All Specializations</option>
                                            <option>Medical Response</option>
                                            <option>Search & Rescue</option>
                                            <option>Fire Suppression</option>
                                            <option>Communications</option>
                                            <option>Logistics Support</option>
                                        </select>
                                    </div>
                                    <div className="emp-filter-group">
                                        <label>Availability:</label>
                                        <select>
                                            <option>Any Status</option>
                                            <option>Available</option>
                                            <option>On Mission</option>
                                            <option>Off Duty</option>
                                        </select>
                                    </div>
                                    <button className="admin-button primary" onClick={() => setActiveTab('add-employee')}>
                                        <span className="material-symbols-outlined">person_add</span>
                                        Onboard New Employee
                                    </button>
                                </div>
                            </div>

                            <div className="emp-grid">
                                <div className="emp-card">
                                    <div className="emp-card-bg"></div>
                                    <div className="emp-card-body">
                                        <div className="emp-card-top">
                                            <div className="emp-avatar">
                                                {/* Placeholder for future images */}
                                                <span className="material-symbols-outlined" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '32px', color: '#999' }}>face</span>
                                            </div>
                                            <span className="emp-status available">Available</span>
                                        </div>
                                        <div className="emp-details">
                                            <h3>Elena Rodriguez</h3>
                                            <p className="emp-branch">North Branch (NB-04)</p>
                                        </div>
                                        <div className="emp-role">
                                            <span className="material-symbols-outlined">medical_services</span>
                                            <span>Medical Lead</span>
                                        </div>
                                        <button className="emp-card-action">
                                            <span className="material-symbols-outlined">edit_square</span>
                                            Manage/Edit
                                        </button>
                                    </div>
                                </div>

                                <div className="emp-card">
                                    <div className="emp-card-bg"></div>
                                    <div className="emp-card-body">
                                        <div className="emp-card-top">
                                            <div className="emp-avatar">
                                                <span className="material-symbols-outlined" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '32px', color: '#999' }}>face</span>
                                            </div>
                                            <span className="emp-status mission">On Mission</span>
                                        </div>
                                        <div className="emp-details">
                                            <h3>Marcus Chen</h3>
                                            <p className="emp-branch">Central Command (CC-01)</p>
                                        </div>
                                        <div className="emp-role">
                                            <span className="material-symbols-outlined">search_check</span>
                                            <span>S&R Specialist</span>
                                        </div>
                                        <button className="emp-card-action">
                                            <span className="material-symbols-outlined">edit_square</span>
                                            Manage/Edit
                                        </button>
                                    </div>
                                </div>

                                <div className="emp-card">
                                    <div className="emp-card-bg"></div>
                                    <div className="emp-card-body">
                                        <div className="emp-card-top">
                                            <div className="emp-avatar">
                                                <span className="material-symbols-outlined" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '32px', color: '#999' }}>face</span>
                                            </div>
                                            <span className="emp-status off-duty">Off Duty</span>
                                        </div>
                                        <div className="emp-details">
                                            <h3>Sarah Jenkins</h3>
                                            <p className="emp-branch">East Branch (EB-02)</p>
                                        </div>
                                        <div className="emp-role">
                                            <span className="material-symbols-outlined">settings_input_antenna</span>
                                            <span>Comms Expert</span>
                                        </div>
                                        <button className="emp-card-action">
                                            <span className="material-symbols-outlined">edit_square</span>
                                            Manage/Edit
                                        </button>
                                    </div>
                                </div>

                                <div className="emp-card">
                                    <div className="emp-card-bg"></div>
                                    <div className="emp-card-body">
                                        <div className="emp-card-top">
                                            <div className="emp-avatar">
                                                <span className="material-symbols-outlined" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '32px', color: '#999' }}>face</span>
                                            </div>
                                            <span className="emp-status available">Available</span>
                                        </div>
                                        <div className="emp-details">
                                            <h3>David Miller</h3>
                                            <p className="emp-branch">West Hub (WH-09)</p>
                                        </div>
                                        <div className="emp-role">
                                            <span className="material-symbols-outlined">inventory</span>
                                            <span>Logistics Lead</span>
                                        </div>
                                        <button className="emp-card-action">
                                            <span className="material-symbols-outlined">edit_square</span>
                                            Manage/Edit
                                        </button>
                                    </div>
                                </div>

                                <div className="emp-add-card" onClick={() => setActiveTab('add-employee')}>
                                    <div className="emp-add-icon">
                                        <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>person_add_alt</span>
                                    </div>
                                    <h4 className="emp-add-title">Quick-Add Employee</h4>
                                    <p className="emp-add-desc">Use for rapid emergency enlistment</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'add-employee' && (
                        <section className="admin-section">
                            <div className="admin-section-header">
                                <h3>Create new employee</h3>
                                <p>Capture identity and specialization so the team can be dispatched quickly.</p>
                            </div>

                            <div className="admin-card">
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
                                            <span>Availability</span>
                                            <select
                                                className="select"
                                                name="availabilityStatus"
                                                value={formData.availabilityStatus}
                                                onChange={handleChange}
                                            >
                                                <option value="AVAILABLE">Available</option>
                                                <option value="BUSY">Busy</option>
                                            </select>
                                        </label>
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
                                    </div>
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

                                    <button type="submit" className="admin-button primary full">Create employee</button>
                                </form>
                            </div>
                        </section>
                    )}
                </div>

                <footer className="admin-footer">
                    Muhafiz Portal (c) 2024 - Secured Command Environment - Level 5 Auth Required
                </footer>
            </div>
        </div>
    );
}