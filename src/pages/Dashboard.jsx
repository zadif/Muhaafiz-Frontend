// src/pages/Dashboard.jsx
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
    const { user, logout } = useAuth();
    const displayName = user?.sub ? user.sub.split('@')[0] : 'Responder';
    const rawRole = user?.role ?? user?.roles ?? user?.authorities ?? 'USER';
    const roleLabel = Array.isArray(rawRole) ? rawRole[0] : rawRole;
    const roleText = typeof roleLabel === 'string'
        ? roleLabel.replace(/^ROLE_/, '')
        : roleLabel?.authority
            ? roleLabel.authority.replace(/^ROLE_/, '')
            : 'USER';

    return (
        <div className="app-shell">
            <header className="site-header">
                <div className="brand">Muhaafiz</div>
                <div className="nav-links">
                    <span className="pill">{roleText}</span>
                    <span className="muted">{user?.sub}</span>
                    <button className="button secondary" onClick={logout}>Log out</button>
                </div>
            </header>

            <main className="page">
                <section className="card dashboard-hero">
                    <span className="eyebrow">User dashboard</span>
                    <h1>Hello, {displayName}</h1>
                    <p className="lead">Track community requests and stay informed about relief updates.</p>
                </section>

                <section className="section">
                    <div className="section-header">
                        <h2>Your overview</h2>
                        <p className="lead">A simple snapshot of your profile and next steps.</p>
                    </div>
                    <div className="grid-3">
                        <div className="card">
                            <h3>Profile</h3>
                            <p className="muted">Email: {user?.sub}</p>
                            <p className="muted">Role: {roleText}</p>
                        </div>
                        <div className="card">
                            <h3>Relief requests</h3>
                            <p className="muted">No active requests connected yet.</p>
                        </div>
                        <div className="card">
                            <h3>Updates</h3>
                            <p className="muted">Stay tuned for mission status and community notices.</p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}