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
        <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#343a40', color: 'white', padding: '15px 20px', borderRadius: '8px' }}>
                <h2>Admin Control Panel</h2>
                <div>
                    <span style={{ marginRight: '20px' }}>Logged in as: {user?.sub}</span>
                    <button onClick={() => { logout(); navigate('/login'); }} style={{ padding: '8px 15px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        Log Out
                    </button>
                </div>
            </div>

            <div style={{ marginTop: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', maxWidth: '600px' }}>
                <h3>Create New Employee</h3>
                {message.text && <p style={{ color: message.type === 'success' ? 'green' : 'red' }}>{message.text}</p>}
                
                <form onSubmit={handleCreateEmployee} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '15px' }}>
                    <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required />
                    <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required />
                    <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
                    <input type="text" name="phoneNumber" placeholder="Phone Number" value={formData.phoneNumber} onChange={handleChange} required />
                   
                    <input type="text" name="cnic" placeholder="CNIC (12345-1234567-1)" value={formData.cnic} onChange={handleChange} required />
                   
 <select name="specialization" value={formData.specialization} onChange={handleChange} required style={{ padding: '8px' }}>
                        <option value="">-- Select Specialization --</option>
                        <option value="DIVER">Diver</option>
                        <option value="DRIVER">Driver</option>
                        <option value="FIREFIGHTER">Firefighter</option>
                        <option value="MEDIC">Medic</option>
                        <option value="SAR_SPECIALIST">SAR Specialist</option>
                    </select>

                    <input type="text" name="loginIdentifier" placeholder="Login Username" value={formData.loginIdentifier} onChange={handleChange} required />
                    <input type="password" name="password" placeholder="Temporary Password" value={formData.password} onChange={handleChange} required />
                    
                    <button type="submit" style={{ marginTop: '10px', padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>
                        Create Employee
                    </button>
                </form>
            </div>
        </div>
    );
}