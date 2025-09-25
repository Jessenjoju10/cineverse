import React, { useState, useEffect } from 'react';
import { LogOut } from 'lucide-react';
import RegisterPage from './pages/Register.jsx';
import LoginPage from './pages/LoginPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';

const FilmIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-green">
        <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
        <line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line>
        <line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line>
        <line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line>
        <line x1="17" y1="7" x2="22" y2="7"></line>
    </svg>
);

const Header = ({ user, onLogout, onNavigate }) => (
    <header className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <div onClick={() => onNavigate('home')} className="flex items-center gap-3 cursor-pointer">
                <FilmIcon />
                <h1 className="text-xl font-bold tracking-wider">CINEVERSE</h1>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm">
                <a href="#" className="text-brand-light-gray hover:text-white transition-colors">Films</a>
                <a href="#" className="text-brand-light-gray hover:text-white transition-colors">Lists</a>
            </nav>
            <div className="flex items-center gap-4">
                {user ? (
                    <>
                        <span className="text-sm font-medium">Hello, {user.username}</span>
                        <button onClick={onLogout} className="flex items-center gap-2 bg-brand-light-dark text-sm font-semibold px-4 py-2 rounded-md hover:bg-gray-700 transition-colors">
                            <LogOut className="w-4 h-4" />
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <button onClick={() => onNavigate('login')} className="text-sm text-brand-light-gray hover:text-white transition-colors">Sign In</button>
                        <button onClick={() => onNavigate('register')} className="bg-brand-green text-sm font-semibold px-4 py-2 rounded-md hover:bg-green-600 transition-colors">Create Account</button>
                    </>
                )}
            </div>
        </div>
    </header>
);

const HomePage = ({ onNavigate }) => (
    <main>
        <section className="text-center py-20 md:py-32">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl md:text-6xl font-bold mb-4">Track films you’ve watched.</h2>
                <p className="text-lg md:text-xl text-brand-light-gray max-w-2xl mx-auto mb-8">
                    Save those you want to see. Tell your friends what’s good.
                </p>
                 <button onClick={() => onNavigate('register')} className="bg-brand-green text-white font-bold px-8 py-4 rounded-lg hover:bg-green-600 transition-colors text-lg">
                    Get Started — It's Free
                </button>
            </div>
        </section>
    </main>
);

function App() {
  const [page, setPage] = useState('home');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = localStorage.getItem('user');
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    }
  }, []);

  const handleLogin = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setPage('home');
  };

  const navigate = (targetPage) => {
    if (user) { // If user is logged in, 'home' button in header should lead to dashboard
        setPage('dashboard');
        return;
    }
    setPage(targetPage);
  };

  const PublicView = () => {
    switch (page) {
        case 'register':
            return <RegisterPage onNavigate={navigate} />;
        case 'login':
            return <LoginPage onNavigate={navigate} onLogin={handleLogin} />;
        default:
            return <HomePage onNavigate={navigate} />;
    }
  };
  
  const PrivateView = () => <DashboardPage user={user} />;

  return (
    <div className="bg-brand-dark text-white min-h-screen font-sans">
        <Header user={user} onLogout={handleLogout} onNavigate={navigate} />
        {user ? <PrivateView /> : <PublicView />}
    </div>
  );
}

export default App;