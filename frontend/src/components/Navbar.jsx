"""Navigation bar component."""
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-purple-600">🍬 Sweet Shop</h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-gray-700">
            <p className="font-medium">{user?.username}</p>
            <p className="text-sm text-gray-500">
              {user?.is_admin ? '👑 Admin' : 'User'}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
