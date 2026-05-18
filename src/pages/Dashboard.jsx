// src/pages/Dashboard.jsx
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
    const { user, logout } = useAuth();

    return (
        <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
            <h1>Welcome to the Dashboard!</h1>
            
            <div style={{ background: '#f4f4f4', padding: '20px', borderRadius: '8px', marginTop: '20px' }}>
                <p><strong>Your Email:</strong> {user?.sub}</p> {/* JWT usually stores email in "sub" */}
                <p><strong>Your Role:</strong> {user?.role || 'USER'}</p> 
            </div>

            <button 
                onClick={logout} 
                style={{ marginTop: '20px', padding: '10px 20px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
                Log Out
            </button>
        </div>
    );
}