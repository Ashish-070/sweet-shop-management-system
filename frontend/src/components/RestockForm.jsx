"""Form to restock sweets."""
import React, { useState, useEffect } from 'react';
import { sweetsAPI } from '../api';

export default function RestockForm({ onRestocked }) {
  const [sweets, setSweets] = useState([]);
  const [selectedSweetId, setSelectedSweetId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchSweets();
  }, []);

  const fetchSweets = async () => {
    try {
      const response = await sweetsAPI.getAll();
      setSweets(response.data);
      if (response.data.length > 0) {
        setSelectedSweetId(response.data.id);
      }
    } catch (err) {
      console.error('Failed to fetch sweets', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError('');
      setSuccess('');
      setLoading(true);

      await sweetsAPI.restock(selectedSweetId, parseInt(quantity));

      setSuccess('Restocked successfully!');
      setQuantity('');

      setTimeout(() => {
        onRestocked();
      }, 1000);
    } catch (err) {
      const message = err.response?.data?.detail || 'Failed to restock';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
          {success}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <select
          value={selectedSweetId}
          onChange={(e) => setSelectedSweetId(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
        >
          <option value="">Select a sweet to restock</option>
          {sweets.map(sweet => (
            <option key={sweet.id} value={sweet.id}>
              {sweet.name} (${sweet.price.toFixed(2)}) - {sweet.quantity} in stock
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Quantity to add"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          min="1"
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading || !selectedSweetId}
        className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded-lg transition"
      >
        {loading ? 'Restocking...' : 'Restock'}
      </button>
    </form>
  );
}
