// src/pages/Dashboard.jsx
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <div className="user-dash-shell">
            <header className="user-dash-header">
                <div className="user-dash-header-left">
                    <div className="user-dash-brand">Muhafiz Portal</div>
                    <nav className="user-dash-nav">
                        <a href="#" className="active">Home</a>
                        <a href="#">My Requests</a>
                        <a href="#">My Compensations</a>
                        <a href="#">Profile</a>
                    </nav>
                </div>
                <div className="user-dash-header-right">
                    <button className="user-icon-btn" type="button">
                        <span className="material-symbols-outlined">notifications</span>
                    </button>
                    <button className="user-icon-btn" type="button" onClick={() => {
                        logout();
                        navigate('/login');
                    }}>
                        <span className="material-symbols-outlined">account_circle</span>
                    </button>
                </div>
            </header>

            <main className="user-dash-main">
                <section className="user-dash-hero">
                    <h1>Citizen Command Center</h1>
                    <p>Submit emergency help requests, track your compensation status,<br />and manage your profile during disaster recovery operations.</p>
                    <button className="user-hero-btn" type="button">
                        <span className="material-symbols-outlined star-icon">asterisk</span>
                        Submit Emergency Help Request
                    </button>
                </section>

                <section className="user-dash-stats">
                    <div className="user-stat-card">
                        <div className="stat-icon-wrap">
                            <span className="material-symbols-outlined">receipt_long</span>
                        </div>
                        <div className="stat-info">
                            <span>Total Requests Submitted</span>
                            <h2>12</h2>
                        </div>
                        <span className="material-symbols-outlined stat-chevron">chevron_right</span>
                    </div>

                    <div className="user-stat-card">
                        <div className="stat-icon-wrap bg-blue">
                            <span className="material-symbols-outlined">payments</span>
                        </div>
                        <div className="stat-info">
                            <span>Pending Compensations</span>
                            <h2 className="text-blue">PKR 45,000</h2>
                        </div>
                        <span className="material-symbols-outlined stat-chevron">chevron_right</span>
                    </div>
                </section>

                <section className="user-dash-table-card">
                    <div className="table-card-header">
                        <h3>Recent Activity</h3>
                        <a href="#" className="view-all-link">
                            View All <span className="material-symbols-outlined">open_in_new</span>
                        </a>
                    </div>
                    <div className="table-responsive">
                        <table className="user-dash-table">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Issue Snippet</th>
                                    <th>Status</th>
                                    <th className="align-right">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Oct 24, 2023</td>
                                    <td>Structural damage reported in Sector G-9...</td>
                                    <td><span className="status-pill urgent">URGENT</span></td>
                                    <td className="align-right"><button className="action-link" type="button">Details</button></td>
                                </tr>
                                <tr>
                                    <td>Oct 22, 2023</td>
                                    <td>Request for clean water supply and rations.</td>
                                    <td><span className="status-pill in-progress">IN PROGRESS</span></td>
                                    <td className="align-right"><button className="action-link" type="button">Details</button></td>
                                </tr>
                                <tr>
                                    <td>Oct 18, 2023</td>
                                    <td>Compensation claim for livestock loss.</td>
                                    <td><span className="status-pill verified">VERIFIED</span></td>
                                    <td className="align-right"><button className="action-link" type="button">Details</button></td>
                                </tr>
                                <tr>
                                    <td>Oct 15, 2023</td>
                                    <td>Medical assistance for neighborhood clinic.</td>
                                    <td><span className="status-pill resolved">RESOLVED</span></td>
                                    <td className="align-right"><button className="action-link" type="button">Details</button></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                   
                </section>

              
            </main>

            <footer className="user-dash-footer">
                <div className="footer-brand">
                    <span className="brand-dot">0</span>
                    <span>&copy; 2026 Muhafiz Portal. Disaster Resilience Unit.</span>
                </div>
                <div className="footer-links">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                    <a href="#">Contact Support</a>
                </div>
            </footer>
        </div>
    );
}