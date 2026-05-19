// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Signup from './pages/Signup';
// We will create these pages in the next step!
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';
function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    {/* Public Route */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />

                    {/* Protected Route */}
                    <Route 
                        path="/dashboard" 
                        element={
                            <ProtectedRoute
                                allowedRoles={['USER']}
                                redirectTo="/login"
                                redirectsByRole={{ ADMIN: '/admin-dashboard', EMPLOYEE: '/employee-dashboard' }}
                            >
                                <Dashboard />
                            </ProtectedRoute>
                        } 
                    />
                    <Route 
                        path="/admin-dashboard" 
                        element={
                            <ProtectedRoute
                                allowedRoles={['ADMIN']}
                                redirectTo="/login"
                                redirectsByRole={{ USER: '/dashboard', EMPLOYEE: '/employee-dashboard' }}
                            >
                                <AdminDashboard />
                            </ProtectedRoute>
                        } 
                    />
                    <Route 
                        path="/employee-dashboard" 
                        element={
                            <ProtectedRoute
                                allowedRoles={['EMPLOYEE']}
                                redirectTo="/login"
                                redirectsByRole={{ ADMIN: '/admin-dashboard', USER: '/dashboard' }}
                            >
                                <EmployeeDashboard />
                            </ProtectedRoute>
                        } 
                    />
                    {/* Redirect unknown routes to login */}
                    <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;