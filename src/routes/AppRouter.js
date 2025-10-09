import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SignupPage from '../pages/SignupPage';
import LoginPage from '../pages/LoginPage';
import PortfolioPage from '../pages/PortfolioPage';

function AppRouter() {
  const [darkMode, setDarkMode] = useState(false);
  const [isAuth, setIsAuth] = useState(localStorage.getItem('isAuthenticated') === 'true');

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  // 🔁 Listen for auth changes (like login/logout in other components)
  useEffect(() => {
    const handleStorageChange = () => {
      setIsAuth(localStorage.getItem('isAuthenticated') === 'true');
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <BrowserRouter>
      <div>
        <button className="theme-toggle-btn" onClick={toggleTheme}>
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>

        <Routes>
          <Route
            path="/"
            element={isAuth ? <Navigate to="/portfolio" replace /> : <Navigate to="/signup" replace />}
          />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/portfolio"
            element={isAuth ? <PortfolioPage /> : <Navigate to="/login" replace />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default AppRouter;
