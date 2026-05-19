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
        return <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>Loading employee dashboard...</div>;
    }

    const profileName = profile
        ? [profile.firstName, profile.lastName].filter(Boolean).join(' ')
        : '';
    const profileIdentifier = profile?.email || profile?.loginIdentifier || profile?.username || user?.sub || 'N/A';

    return (
        <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>Employee Dashboard</h2>
                <button
                    onClick={() => {
                        logout();
                        navigate('/login');
                    }}
                    style={{ padding: '8px 15px' }}
                >
                    Log Out
                </button>
            </div>

            <p>Logged in as: {user?.sub}</p>
            {error && <p style={{ color: 'red' }}>{error}</p>}

            <div style={{ marginTop: '20px' }}>
                <h3>My Profile</h3>
                {profile ? (
                    <div style={{ background: '#f4f4f4', padding: '15px', borderRadius: '6px' }}>
                        <p><strong>Name:</strong> {profileName || 'N/A'}</p>
                        <p><strong>Email or Identifier:</strong> {profileIdentifier}</p>
                        <p><strong>Phone:</strong> {profile?.phoneNumber || 'N/A'}</p>
                        <p><strong>CNIC:</strong> {profile?.cnic || 'N/A'}</p>
                        <p><strong>Specialization:</strong> {profile?.specialization || 'N/A'}</p>
                        <p><strong>Availability:</strong> {profile?.availabilityStatus || 'N/A'}</p>
                        <details style={{ marginTop: '10px' }}>
                            <summary>Raw profile data</summary>
                            <pre style={{ background: '#fff', padding: '10px', borderRadius: '4px' }}>
                                {JSON.stringify(profile, null, 2)}
                            </pre>
                        </details>
                    </div>
                ) : (
                    <p>No profile data available.</p>
                )}
            </div>

            <div style={{ marginTop: '20px' }}>
                <h3>My Missions</h3>
                {missions.length === 0 ? (
                    <p>No missions assigned.</p>
                ) : (
                    missions.map((mission, index) => (
                        <div
                            key={mission?.id || index}
                            style={{ background: '#f4f4f4', padding: '15px', borderRadius: '6px', marginTop: '10px' }}
                        >
                            <p style={{ marginTop: 0 }}>
                                <strong>
                                    {typeof mission === 'string'
                                        ? mission
                                        : mission?.name || mission?.title || mission?.missionName || `Mission ${index + 1}`}
                                </strong>
                            </p>
                            <details>
                                <summary>Raw mission data</summary>
                                <pre style={{ background: '#fff', padding: '10px', borderRadius: '4px' }}>
                                    {JSON.stringify(mission, null, 2)}
                                </pre>
                            </details>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
