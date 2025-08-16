import React, { useState, useEffect } from 'react';
import { Package, AlertTriangle } from 'lucide-react';
import Header from './components/Header';
import OrderCard from './components/OrderCard';
import StockAlert from './components/StockAlert';
import { Order, StockItem } from './types';
import { mockOrders, mockStock } from './data/mockData';

function App() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [stock, setStock] = useState<StockItem[]>(mockStock);
  const [selectedTab, setSelectedTab] = useState<'all' | 'pending' | 'preparing' | 'ready'>('all');

  const handleStatusUpdate = (orderId: string, newStatus: Order['status']) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const getFilteredOrders = () => {
    if (selectedTab === 'all') return orders;
    return orders.filter(order => order.status === selectedTab);
  };

  const getTabCount = (status: Order['status']) => {
    return orders.filter(order => order.status === status).length;
  };

  const activeOrdersCount = orders.filter(order => order.status !== 'ready').length;
  const criticalAlerts = stock.filter(item => item.status === 'out' || item.status === 'low').length;

  // Check if any orders contain ingredients that are out of stock
  const getOrdersWithUnavailableIngredients = () => {
    const outOfStockIngredients = stock.filter(item => item.status === 'out').map(item => item.id);
    return orders.filter(order =>
      order.items.some(item =>
        item.ingredients.some(ingredient => outOfStockIngredients.includes(ingredient))
      )
    );
  };

  const ordersWithIssues = getOrdersWithUnavailableIngredients();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeOrders={activeOrdersCount} pendingAlerts={criticalAlerts} />
      
      <main className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Orders Section */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-800">Order Management</h2>
                <div className="text-sm text-gray-600">
                  {getFilteredOrders().length} orders
                </div>
              </div>

              {/* Order Status Tabs */}
              <div className="flex space-x-1 mb-6 bg-gray-100 rounded-lg p-1">
                {[
                  { key: 'all', label: 'All Orders', count: orders.length },
                  { key: 'pending', label: 'Pending', count: getTabCount('pending') },
                  { key: 'preparing', label: 'Preparing', count: getTabCount('preparing') },
                  { key: 'ready', label: 'Ready', count: getTabCount('ready') }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setSelectedTab(tab.key as any)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      selectedTab === tab.key
                        ? 'bg-white text-orange-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                      selectedTab === tab.key
                        ? 'bg-orange-100 text-orange-600'
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {tab.count}
                    </span>
                  </button>
                ))}
              </div>

              {/* Unavailable Ingredients Warning */}
              {ordersWithIssues.length > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                  <div className="flex items-start space-x-2">
                    <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-red-800 mb-1">
                        Cannot Process Some Orders
                      </h3>
                      <p className="text-sm text-red-700">
                        {ordersWithIssues.length} order(s) contain ingredients that are out of stock. 
                        Please check inventory before proceeding.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Orders Grid */}
              <div className="grid gap-4">
                {getFilteredOrders().length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No orders found for this status</p>
                  </div>
                ) : (
                  getFilteredOrders().map((order) => (
                    <OrderCard
                      key={order.id}
                      order={order}
                      onStatusUpdate={handleStatusUpdate}
                    />
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Stock Management Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center space-x-2 mb-6">
                <Package className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg font-bold text-gray-800">Ingredient Stock</h2>
              </div>

              <StockAlert stockItems={stock} />

              <div className="mt-6 space-y-3">
                <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wide">
                  All Ingredients
                </h3>
                {stock.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-800 text-sm">{item.name}</p>
                      <p className="text-xs text-gray-600">
                        Min: {item.minLevel} {item.unit}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className={`font-semibold text-sm ${
                        item.status === 'out' ? 'text-red-600' :
                        item.status === 'low' ? 'text-yellow-600' : 'text-green-600'
                      }`}>
                        {item.currentLevel} {item.unit}
                      </p>
                      <div className={`w-2 h-2 rounded-full ml-auto mt-1 ${
                        item.status === 'out' ? 'bg-red-500' :
                        item.status === 'low' ? 'bg-yellow-500' : 'bg-green-500'
                      }`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;