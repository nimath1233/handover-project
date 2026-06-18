import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerStaff } from '../../services/authService.js';
import { AuthContext } from '../../context/AuthContext.jsx';
import { Mail, Lock, User, Briefcase, Building, Key } from 'lucide-react';

export default function Signup() {
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [signupRole, setSignupRole] = useState('admin');

    const [staffData, setStaffData] = useState({
        fullName: '', staffId: '', department: '', email: '', password: ''
    });

    const handleStaffChange = (e) => setStaffData({ ...staffData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const data = await registerStaff(staffData);
            login(data.user);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed. Please check your details.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
            <div style={{ flex: '0 0 45%', background: 'linear-gradient(135deg, #0f172a 0%, #064e3b 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '4rem', color: 'white', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'relative', zIndex: 10 }}>
                    <div style={{ width: '400px', height: '250px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '1rem', backdropFilter: 'blur(10px)', marginBottom: '2rem', display: 'flex', alignItems: 'center', padding: '2rem' }}>
                        <div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Manage collection with precision.</h3>
                            <p style={{ color: '#cbd5e1', fontSize: '0.875rem', marginTop: '0.5rem', lineHeight: 1.6 }}>Track book inventory, manage student profiles, and process library loans directly from your dashboard.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ flex: '1', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '2rem', maxHeight: '100vh', overflowY: 'auto' }}>
                     <div style={{ width: '100%', maxWidth: '500px', backgroundColor: 'white', padding: '2.5rem 3rem', borderRadius: '1.5rem', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.05)' }}>
                    
                    <div style={{ marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '0.5rem' }}>Librarian Registration</h2>
                        <p style={{ color: '#64748b', fontSize: '0.875rem' }}>Create a new staff account to manage the library.</p>
                    </div>

                    {error && (
                        <div style={{ backgroundColor: '#fef2f2', color: '#ef4444', padding: '0.75rem 1rem', borderRadius: '0.5rem', fontSize: '0.875rem', marginBottom: '1.5rem', border: '1px solid #fca5a5' }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        
                         <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#334155', marginBottom: '0.5rem' }}>Full Name</label>
                                    <div style={{ position: 'relative' }}>
                                        <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                                        <input type="text" name="fullName" placeholder="Johnathan Doe" value={staffData.fullName} onChange={handleStaffChange} required style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 2.75rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', outline: 'none', backgroundColor: '#f8fafc', fontSize: '0.875rem' }} />
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <div style={{ flex: 1 }}>
                                        <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#334155', marginBottom: '0.5rem' }}>Staff ID</label>
                                        <div style={{ position: 'relative' }}>
                                            <Briefcase size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                                            <input type="text" name="staffId" placeholder="LM-2024-001" value={staffData.staffId} onChange={handleStaffChange} required style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 2.75rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', outline: 'none', backgroundColor: '#f8fafc', fontSize: '0.875rem' }} />
                                        </div>
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#334155', marginBottom: '0.5rem' }}>Department</label>
                                        <div style={{ position: 'relative' }}>
                                            <Building size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                                            <select name="department" value={staffData.department} onChange={handleStaffChange} required style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 2.75rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', outline: 'none', backgroundColor: '#f8fafc', fontSize: '0.875rem', appearance: 'none' }}>
                                                <option value="" disabled>Select Dept.</option>
                                                <option value="Circulation">Circulation</option>
                                                <option value="Cataloging">Cataloging</option>
                                                <option value="Administration">Administration</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#334155', marginBottom: '0.5rem' }}>Email Address</label>
                                    <div style={{ position: 'relative' }}>
                                        <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                                        <input type="email" name="email" placeholder="staff@school.edu" value={staffData.email} onChange={handleStaffChange} required style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 2.75rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', outline: 'none', backgroundColor: '#f8fafc', fontSize: '0.875rem' }} />
                                    </div>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#334155', marginBottom: '0.5rem' }}>Password</label>
                                    <div style={{ position: 'relative' }}>
                                        <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                                        <input type="password" name="password" placeholder="••••••••" value={staffData.password} onChange={handleStaffChange} required minLength="6" style={{ width: '100%', padding: '0.75rem 2.75rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', outline: 'none', backgroundColor: '#f8fafc', fontSize: '1rem', letterSpacing: '2px' }} />
                                    </div>
                                </div>
                        
                        <button type="submit" disabled={isLoading} style={{ width: '100%', padding: '0.875rem', backgroundColor: '#06b6d4', color: 'white', border: 'none', borderRadius: '0.5rem', fontSize: '0.875rem', fontWeight: 'bold', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', marginTop: '0.5rem', transition: 'background-color 0.2s', boxShadow: '0 4px 6px -1px rgba(6, 182, 212, 0.3)' }}>
                            {isLoading ? "Creating..." : "Create Account"}
                        </button>
                    </form>

                    <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                        <p style={{ fontSize: '0.875rem', color: '#64748b' }}>
                            Already have an account? <Link to="/login" style={{ color: '#06b6d4', fontWeight: 600, textDecoration: 'none' }}>Log In</Link>
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
}
