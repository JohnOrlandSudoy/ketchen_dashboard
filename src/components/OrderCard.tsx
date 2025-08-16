import React from 'react';
import { User, MessageSquare, Timer, ArrowRight } from 'lucide-react';
import { Order } from '../types';
import StatusBadge from './StatusBadge';

interface OrderCardProps {
  order: Order;
  onStatusUpdate: (orderId: string, newStatus: Order['status']) => void;
}

const OrderCard: React.FC<OrderCardProps> = ({ order, onStatusUpdate }) => {
  const getNextStatus = (): Order['status'] | null => {
    switch (order.status) {
      case 'pending':
        return 'preparing';
      case 'preparing':
        return 'ready';
      case 'ready':
        return null;
      default:
        return null;
    }
  };

  const nextStatus = getNextStatus();
  const timeElapsed = Math.floor((Date.now() - order.timestamp.getTime()) / 60000);

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="bg-gray-100 p-2 rounded-lg">
            <User className="w-5 h-5 text-gray-600" />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-800">{order.customerName}</h3>
            {order.tableNumber && (
              <p className="text-sm text-gray-600">Table {order.tableNumber}</p>
            )}
          </div>
        </div>
        <div className="text-right">
          <StatusBadge status={order.status} />
          <div className="flex items-center space-x-1 mt-2 text-sm text-gray-500">
            <Timer className="w-4 h-4" />
            <span>{timeElapsed}m ago</span>
          </div>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <h4 className="font-medium text-gray-700">Items:</h4>
        {order.items.map((item) => (
          <div key={item.id} className="bg-gray-50 rounded-lg p-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="font-medium text-gray-800">{item.quantity}x {item.name}</span>
                {item.specialRequests && (
                  <p className="text-sm text-orange-600 mt-1">• {item.specialRequests}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {order.specialInstructions && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
          <div className="flex items-start space-x-2">
            <MessageSquare className="w-4 h-4 text-yellow-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-yellow-800">Special Instructions:</p>
              <p className="text-sm text-yellow-700">{order.specialInstructions}</p>
            </div>
          </div>
        </div>
      )}

      {nextStatus && (
        <button
          onClick={() => onStatusUpdate(order.id, nextStatus)}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
        >
          <span>Mark as {nextStatus === 'preparing' ? 'Preparing' : 'Ready'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default OrderCard;