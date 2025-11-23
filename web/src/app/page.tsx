'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [address, setAddress] = useState({
    street: '',
    city: '',
    state: '',
    zip: ''
  });
  const [status, setStatus] = useState('');

  useEffect(() => {
    // Load saved address from localStorage on mount
    const saved = localStorage.getItem('payplus_user_address');
    if (saved) {
      setAddress(JSON.parse(saved));
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('payplus_user_address', JSON.stringify(address));
    setStatus('Address saved successfully!');
    setTimeout(() => setStatus(''), 3000);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md glass-panel rounded-2xl p-8 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            PayPlus
          </h1>
          <p className="text-gray-400">Privacy-First Shipping Dashboard</p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Street Address</label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-xl glass-input outline-none"
              placeholder="123 Home Lane"
              value={address.street}
              onChange={(e) => setAddress({ ...address, street: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">City</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl glass-input outline-none"
                placeholder="New York"
                value={address.city}
                onChange={(e) => setAddress({ ...address, city: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">State</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl glass-input outline-none"
                placeholder="NY"
                value={address.state}
                onChange={(e) => setAddress({ ...address, state: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">ZIP Code</label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-xl glass-input outline-none"
              placeholder="10001"
              value={address.zip}
              onChange={(e) => setAddress({ ...address, zip: e.target.value })}
            />
          </div>

          <button
            onClick={handleSave}
            className="w-full py-3 rounded-xl glass-button mt-4"
          >
            Save Profile
          </button>

          {status && (
            <div className="text-center text-green-400 text-sm animate-pulse">
              {status}
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-white/10 text-center">
          <p className="text-xs text-gray-500">
            Your data is stored locally and used only to find UPS Access Points.
          </p>
        </div>
      </div>
    </main>
  );
}
