import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function EmployeeDashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [missions, setMissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let isMounted = true;

        const getErrorMessage = (reason, fallback) => {
            const data = reason?.response?.data;
            if (typeof data === 'string') return data;
            if (data && typeof data === 'object' && typeof data.message === 'string') return data.message;
            if (typeof reason?.message === 'string') return reason.message;
            return fallback;
        };

        const loadEmployeeData = async () => {
            try {
                setError('');
                const [profileResult, missionsResult] = await Promise.allSettled([
                    api.get('/api/employee/me'),
                    api.get('/api/employee/my-missions')
                ]);

                if (!isMounted) return;

                const errors = [];

                if (profileResult.status === 'fulfilled') {
                    const data = profileResult.value.data;
                    if (data && typeof data === 'object') {
                        setProfile(data);
                    } else {
                        setProfile(null);
                        errors.push(typeof data === 'string' ? data : 'Failed to load profile.');
                    }
                } else {
                    setProfile(null);
                    errors.push(getErrorMessage(profileResult.reason, 'Failed to load profile.'));
                }

                if (missionsResult.status === 'fulfilled') {
                    const response = missionsResult.value;
                    if (response.status === 204) {
                        setMissions([]);
                    } else if (Array.isArray(response.data)) {
                        setMissions(response.data);
                    } else {
                        setMissions([]);
                    }
                } else {
                    setMissions([]);
                    errors.push(getErrorMessage(missionsResult.reason, 'Failed to load missions.'));
                }

                if (errors.length > 0) {
                    setError(errors.filter(Boolean).join(' '));
                }
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        loadEmployeeData();

        return () => {
            isMounted = false;
        };
    }, []);

    if (loading) {
        return (
            <div className="app-shell">
                <div className="page">
                    <div className="card">Loading employee dashboard...</div>
                </div>
            </div>
        );
    }

    const profileName = profile
        ? [profile.firstName, profile.lastName].filter(Boolean).join(' ')
        : '';
    const profileIdentifier = profile?.email || profile?.loginIdentifier || profile?.username || user?.sub || 'N/A';

    return (
        <div className="app-shell">
            <header className="site-header">
                <div className="brand">Muhaafiz</div>
                <div className="nav-links">
                    <span className="pill">Employee</span>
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
                    <span className="eyebrow">Employee dashboard</span>
                    <h1>Stay mission-ready</h1>
                    <p className="lead">Your profile and assignments, organized for fast response.</p>
                </section>

                {error && <div className="notice error">{error}</div>}

                <section className="section grid-2">
                    <div className="card">
                        <h3>My Profile</h3>
                        {profile ? (
                            <div>
                                <p><strong>Name:</strong> {profileName || 'N/A'}</p>
                                <p><strong>Email or Identifier:</strong> {profileIdentifier}</p>
                                <p><strong>Phone:</strong> {profile?.phoneNumber || 'N/A'}</p>
                                <p><strong>CNIC:</strong> {profile?.cnic || 'N/A'}</p>
                            </div>
                        ) : (
                            <p className="muted">No profile data available.</p>
                        )}
                    </div>
                    <div className="card">
                        <h3>Readiness</h3>
                        <p className="muted">Specialization: {profile?.specialization || 'N/A'}</p>
                        <p className="muted">Availability: {profile?.availabilityStatus || 'N/A'}</p>
                        <p className="muted">Assigned missions: {missions.length}</p>
                    </div>
                </section>

                <section className="section">
                    <div className="section-header">
                        <h2>My Missions</h2>
                        <p className="lead">Assigned missions and field notes.</p>
                    </div>
                    {missions.length === 0 ? (
                        <div className="card muted">No missions assigned.</div>
                    ) : (
                        <div className="grid-2">
                            {missions.map((mission, index) => (
                                <div key={mission?.id || index} className="card">
                                    <p>
                                        <strong>
                                            {typeof mission === 'string'
                                                ? mission
                                                : mission?.name || mission?.title || mission?.missionName || `Mission ${index + 1}`}
                                        </strong>
                                    </p>
                                    <details>
                                        <summary>Raw mission data</summary>
                                        <pre>{JSON.stringify(mission, null, 2)}</pre>
                                    </details>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}
