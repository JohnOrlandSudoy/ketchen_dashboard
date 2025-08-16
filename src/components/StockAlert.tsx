import React from 'react';
import { AlertTriangle, Package, XCircle } from 'lucide-react';
import { StockItem } from '../types';

interface StockAlertProps {
  stockItems: StockItem[];
}

const StockAlert: React.FC<StockAlertProps> = ({ stockItems }) => {
  const criticalItems = stockItems.filter(item => item.status === 'out');
  const lowItems = stockItems.filter(item => item.status === 'low');

  const getStatusIcon = (status: StockItem['status']) => {
    switch (status) {
      case 'out':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'low':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      default:
        return <Package className="w-5 h-5 text-green-500" />;
    }
  };

  const getStatusColor = (status: StockItem['status']) => {
    switch (status) {
      case 'out':
        return 'bg-red-50 border-red-200';
      case 'low':
        return 'bg-yellow-50 border-yellow-200';
      default:
        return 'bg-green-50 border-green-200';
    }
  };

  if (criticalItems.length === 0 && lowItems.length === 0) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center space-x-2">
          <Package className="w-5 h-5 text-green-500" />
          <p className="text-green-800 font-medium">All ingredients are well stocked</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {criticalItems.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-3">
            <XCircle className="w-5 h-5 text-red-500" />
            <h3 className="font-semibold text-red-800">Out of Stock - Urgent!</h3>
          </div>
          <div className="space-y-2">
            {criticalItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between bg-white p-2 rounded border">
                <span className="font-medium text-red-700">{item.name}</span>
                <span className="text-sm text-red-600">{item.currentLevel} {item.unit}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {lowItems.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-yellow-500" />
            <h3 className="font-semibold text-yellow-800">Low Stock Warning</h3>
          </div>
          <div className="space-y-2">
            {lowItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between bg-white p-2 rounded border">
                <span className="font-medium text-yellow-700">{item.name}</span>
                <span className="text-sm text-yellow-600">{item.currentLevel} {item.unit}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StockAlert;