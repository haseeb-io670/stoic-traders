import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductManagement from './ProductManagement';
import ContactForms from './ContactForms';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('products');
  const navigate = useNavigate();
  
  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    navigate('/admin');
  };

  const adminUser = JSON.parse(localStorage.getItem('adminUser') || '{}');

  const tabs = [
    { id: 'products', name: 'Product Management', icon: '📦' },
    { id: 'contacts', name: 'Contact Forms', icon: '📧' }
  ];

  return (
    <div className="min-h-screen bg-secondary">
      {/* Header */}
      <div className="bg-secondary border-b border-primary/10 px-8 py-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-display font-light text-primary">Admin Dashboard</h1>
            <p className="text-primary/60 font-light mt-1">Manage your store products and customer inquiries</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm font-light text-primary">Welcome back,</p>
              <p className="text-primary/80 font-light">{adminUser.name || adminUser.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-primary text-secondary px-4 py-2 text-sm font-light hover:bg-primary/90 transition-colors duration-300"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-secondary border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-light text-sm transition-colors duration-300 ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-primary/60 hover:text-primary hover:border-primary/30'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.name}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'products' && <ProductManagement />}
        {activeTab === 'contacts' && <ContactForms />}
      </div>
    </div>
  );
};

export default AdminDashboard;