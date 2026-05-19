// src/components/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const normalizeRoles = (user) => {
    const rawRoles = user?.role ?? user?.roles ?? user?.authorities ?? 'USER';
    const roleList = Array.isArray(rawRoles) ? rawRoles : [rawRoles];

    const normalized = roleList
        .map((role) => {
            if (typeof role === 'string') return role;
            if (role && typeof role === 'object' && role.authority) return role.authority;
            return '';
        })
        .filter(Boolean)
        .map((role) => role.replace(/^ROLE_/, '').toUpperCase());

    return normalized.length > 0 ? normalized : ['USER'];
};

const ProtectedRoute = ({ children, allowedRoles, redirectTo = '/dashboard', redirectsByRole }) => {
    const { user } = useAuth();

    if (!user) {
        // Not logged in? Kick them to the login page
        return <Navigate to="/login" replace />;
    }

    const roles = normalizeRoles(user);
    if (allowedRoles && !roles.some((role) => allowedRoles.includes(role))) {
        const roleRedirect = roles.map((role) => redirectsByRole?.[role]).find(Boolean);
        return <Navigate to={roleRedirect || redirectTo} replace />;
    }

    return children;
};

export default ProtectedRoute;