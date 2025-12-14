"""Grid display for sweets."""
import React from 'react';
import SweetCard from './SweetCard';

export default function SweetGrid({ sweets, onPurchaseSuccess }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {sweets.map((sweet) => (
        <SweetCard 
          key={sweet.id} 
          sweet={sweet} 
          onPurchaseSuccess={onPurchaseSuccess}
        />
      ))}
    </div>
  );
}
