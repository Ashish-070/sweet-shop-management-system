"""Main dashboard page."""
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import SweetGrid from '../components/SweetGrid';
import AdminPanel from '../components/AdminPanel';
import { sweetsAPI } from '../api';

export default function Dashboard() {
  const { isAdmin, loading: authLoading } = useAuth();
  const [sweets, setSweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    fetchSweets();
  }, []);

  const fetchSweets = async (filters = {}) => {
    try {
      setLoading(true);
      setError('');
      const response = await sweetsAPI.getAll();
      setSweets(response.data);
    } catch (err) {
      setError('Failed to load sweets');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (filters) => {
    try {
      setLoading(true);
      const response = await sweetsAPI.search(
        filters.name,
        filters.category,
        filters.minPrice,
        filters.maxPrice
      );
      setSweets(response.data);
    } catch (err) {
      setError('Search failed');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSweetAdded = () => {
    fetchSweets();
    setShowAdmin(false);
  };

  const handleSweetRestocked = () => {
    fetchSweets();
  };

  if (authLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">🍬 Sweet Shop</h1>
          {isAdmin && (
            <button
              onClick={() => setShowAdmin(!showAdmin)}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition"
            >
              {showAdmin ? 'Hide' : 'Show'} Admin Panel
            </button>
          )}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {showAdmin && isAdmin && (
          <AdminPanel onSweetAdded={handleSweetAdded} onRestocked={handleSweetRestocked} />
        )}

        <SearchBar onSearch={handleSearch} />

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-gray-600">Loading sweets...</div>
          </div>
        ) : sweets.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No sweets found</p>
          </div>
        ) : (
          <SweetGrid sweets={sweets} onPurchaseSuccess={fetchSweets} />
        )}
      </main>
    </div>
  );
}
