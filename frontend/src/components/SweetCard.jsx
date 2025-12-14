"""Individual sweet card component."""
import React, { useState } from 'react';
import { sweetsAPI } from '../api';
import { useAuth } from '../context/AuthContext';

export default function SweetCard({ sweet, onPurchaseSuccess }) {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { isAdmin } = useAuth();

  const handlePurchase = async () => {
    try {
      setError('');
      setSuccess('');
      setLoading(true);
      
      await sweetsAPI.purchase(sweet.id, quantity);
      setSuccess(`Purchased ${quantity} ${sweet.name}(s)!`);
      setQuantity(1);
      
      setTimeout(() => {
        onPurchaseSuccess();
      }, 500);
    } catch (err) {
      const message = err.response?.data?.detail || 'Purchase failed';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const isOutOfStock = sweet.quantity === 0;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="bg-gradient-to-r from-purple-400 to-pink-400 h-32 flex items-center justify-center">
        <span className="text-5xl">🍬</span>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{sweet.name}</h3>
        
        <div className="flex justify-between mb-2">
          <span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
            {sweet.category}
          </span>
          <span className={`text-sm font-medium ${isOutOfStock ? 'text-red-600' : 'text-green-600'}`}>
            {isOutOfStock ? 'Out of Stock' : `${sweet.quantity} in stock`}
          </span>
        </div>

        {sweet.description && (
          <p className="text-gray-600 text-sm mb-3">{sweet.description}</p>
        )}

        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-purple-600">${sweet.price.toFixed(2)}</span>
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 text-sm px-3 py-2 rounded-lg mb-3">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 text-green-700 text-sm px-3 py-2 rounded-lg mb-3">
            {success}
          </div>
        )}

        {!isOutOfStock && (
          <div className="flex gap-2 mb-3">
            <select
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value))}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            >
              {[...Array(Math.min(10, sweet.quantity))].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
          </div>
        )}

        <button
          onClick={handlePurchase}
          disabled={isOutOfStock || loading}
          className={`w-full font-medium py-2 px-4 rounded-lg transition ${
            isOutOfStock || loading
              ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
              : 'bg-purple-600 hover:bg-purple-700 text-white'
          }`}
        >
          {loading ? 'Processing...' : isOutOfStock ? 'Out of Stock' : 'Purchase'}
        </button>

        {isAdmin && (
          <div className="mt-3 pt-3 border-t border-gray-200 text-sm">
            <p className="text-gray-600">Admin: ${sweet.price.toFixed(2)}</p>
          </div>
        )}
      </div>
    </div>
  );
}
