"""Admin panel for managing sweets."""
import React, { useState } from 'react';
import AddSweetForm from './AddSweetForm';
import RestockForm from './RestockForm';

export default function AdminPanel({ onSweetAdded, onRestocked }) {
  const [activeTab, setActiveTab] = useState('add');

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">⚙️ Admin Panel</h2>

      <div className="flex gap-4 mb-6 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('add')}
          className={`px-4 py-2 font-medium transition ${
            activeTab === 'add'
              ? 'text-purple-600 border-b-2 border-purple-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          Add Sweet
        </button>
        <button
          onClick={() => setActiveTab('restock')}
          className={`px-4 py-2 font-medium transition ${
            activeTab === 'restock'
              ? 'text-purple-600 border-b-2 border-purple-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          Restock
        </button>
      </div>

      {activeTab === 'add' && <AddSweetForm onSweetAdded={onSweetAdded} />}
      {activeTab === 'restock' && <RestockForm onRestocked={onRestocked} />}
    </div>
  );
}
