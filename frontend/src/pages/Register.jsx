import React, { useState } from 'react';
import { Mail, User, Lock } from 'lucide-react';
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

function RegisterPage({ onNavigate }) {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { username, email, password } = formData;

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

    if (!username || !email || !password) {
      setError('Please fill out all fields.');
      setLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
        },
      };

      await axios.post(
        '/api/users/register',
        { username, email, password },
        config
      );
      
      console.log('User registered successfully!');
      onNavigate('login'); // Navigate to login page on success

    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred during registration.');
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
            <h2 className="text-2xl font-bold text-center mb-2">Create an Account</h2>
            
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
                    <label htmlFor="username" className="text-sm font-medium text-brand-light-gray block mb-2">Username</label>
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                            <User className="h-5 w-5 text-gray-400" />
                        </span>
                        <input 
                            type="text" 
                            id="username"
                            name="username"
                            value={username}
                            onChange={onChange}
                            className="w-full pl-10 pr-3 py-2 bg-brand-dark border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-green"
                            placeholder="yourusername"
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
                    {loading ? 'Creating Account...' : 'Create Account'}
                </button>
            </form>
            <p className="text-center text-sm text-brand-light-gray mt-6">
                Already have an account?{' '}
                <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('login') }} className="font-medium text-brand-green hover:underline">
                    Sign In
                </a>
            </p>
        </div>
    </div>
  );
}

export default RegisterPage;