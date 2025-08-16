import React from 'react';
import { Bell, Clock } from 'lucide-react';

interface HeaderProps {
  activeOrders: number;
  pendingAlerts: number;
}

const Header: React.FC<HeaderProps> = ({ activeOrders, pendingAlerts }) => {
  return (
    <header className="bg-white shadow-lg border-b border-gray-200">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <img src="/logo.svg" alt="Logo" className="w-10 h-10" />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Kitchen Dashboard</h1>
                <p className="text-sm text-gray-600">Order Management System</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-lg">
              <Clock className="w-5 h-5 text-blue-600" />
              <span className="text-blue-800 font-medium">
                {new Date().toLocaleTimeString()}
              </span>
            </div>
            
            <div className="flex items-center space-x-2 bg-green-50 px-4 py-2 rounded-lg">
              <span className="text-green-800 font-semibold">{activeOrders}</span>
              <span className="text-green-600">Active Orders</span>
            </div>
            
            <div className="relative">
              <Bell className="w-6 h-6 text-gray-600 hover:text-orange-500 cursor-pointer" />
              {pendingAlerts > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {pendingAlerts}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;