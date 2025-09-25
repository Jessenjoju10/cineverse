import React, { useState } from 'react';
import { Mail, Lock } from 'lucide-react';
import axios from 'axios';

const FilmIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-green">
    <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
    <line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line>
    <line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line>
    <line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line>
    <line x1="17" y1="7" x2="22" y2="7"></line>
  </svg>
);

// CHANGE #1: We now accept 'onLogin' as a prop from App.jsx
function LoginPage({ onNavigate, onLogin }) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { email, password } = formData;

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data } = await axios.post('/api/users/login', { email, password });
      console.log('Login successful:', data);
      
      // CHANGE #2: Instead of just navigating, we send the user data back to App.jsx
      onLogin(data);

    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred during login.');
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="bg-brand-dark text-white min-h-screen font-sans flex flex-col items-center justify-center p-4">
        <div 
            onClick={() => onNavigate('home')} 
            className="flex items-center gap-3 mb-8 cursor-pointer"
        >
            <FilmIcon />
            <h1 className="text-xl font-bold tracking-wider">CINEVERSE</h1>
        </div>

        <div className="w-full max-w-md bg-brand-light-dark p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-center mb-2">Sign In</h2>
            
            {error && <p className="bg-red-500/20 text-red-400 text-sm text-center p-2 rounded-md mb-4">{error}</p>}
            
            <form onSubmit={onSubmit} className="space-y-6">
                <div>
                    <label htmlFor="email" className="text-sm font-medium text-brand-light-gray block mb-2">Email Address</label>
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                            <Mail className="h-5 w-5 text-gray-400" />
                        </span>
                        <input 
                            type="email" 
                            id="email"
                            name="email"
                            value={email}
                            onChange={onChange}
                            className="w-full pl-10 pr-3 py-2 bg-brand-dark border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-green"
                            placeholder="you@example.com"
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="password" className="text-sm font-medium text-brand-light-gray block mb-2">Password</label>
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                            <Lock className="h-5 w-5 text-gray-400" />
                        </span>
                        <input 
                            type="password" 
                            id="password"
                            name="password"
                            value={password}
                            onChange={onChange}
                            className="w-full pl-10 pr-3 py-2 bg-brand-dark border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-green"
                            placeholder="••••••••"
                        />
                    </div>
                </div>

                <button 
                    type="submit"
                    disabled={loading}
                    className="w-full bg-brand-green text-white font-semibold py-3 rounded-md hover:bg-green-600 transition-colors disabled:bg-gray-500"
                >
                    {loading ? 'Signing In...' : 'Sign In'}
                </button>
            </form>
            <p className="text-center text-sm text-brand-light-gray mt-6">
                Don't have an account?{' '}
                <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('register') }} className="font-medium text-brand-green hover:underline">
                    Create one
                </a>
            </p>
        </div>
    </div>
  );
}

export default LoginPage;