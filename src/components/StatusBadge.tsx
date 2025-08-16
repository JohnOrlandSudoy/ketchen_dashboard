import React from 'react';
import { Clock, ChefHat, CheckCircle } from 'lucide-react';

interface StatusBadgeProps {
  status: 'pending' | 'preparing' | 'ready';
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'pending':
        return {
          icon: Clock,
          text: 'Pending',
          className: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        };
      case 'preparing':
        return {
          icon: ChefHat,
          text: 'Preparing',
          className: 'bg-blue-100 text-blue-800 border-blue-200',
        };
      case 'ready':
        return {
          icon: CheckCircle,
          text: 'Ready',
          className: 'bg-green-100 text-green-800 border-green-200',
        };
      default:
        return {
          icon: Clock,
          text: 'Unknown',
          className: 'bg-gray-100 text-gray-800 border-gray-200',
        };
    }
  };

  const { icon: Icon, text, className } = getStatusConfig();

  return (
    <div className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium border ${className}`}>
      <Icon className="w-4 h-4" />
      <span>{text}</span>
    </div>
  );
};

export default StatusBadge;