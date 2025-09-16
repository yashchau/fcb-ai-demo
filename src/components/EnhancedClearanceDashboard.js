// Enhanced Clearance Dashboard - Task: 1211367962738435
// New clearance dashboard with daily balance view and variance indicators

import React, { useState } from 'react';
import { TrendingUp, TrendingDown, AlertCircle, CheckCircle, DollarSign } from 'lucide-react';
import { clearanceData } from '../data/mockData';

const EnhancedClearanceDashboard = () => {
  const [selectedAccount, setSelectedAccount] = useState('All Accounts');

  const getVarianceColor = (variance) => {
    if (Math.abs(variance) < 10000) return 'text-green-600 bg-green-50';
    if (Math.abs(variance) < 50000) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getVarianceIcon = (variance) => {
    if (variance < 0) return <TrendingDown className="w-4 h-4" />;
    return <TrendingUp className="w-4 h-4" />;
  };

  const getCompletenessColor = (status) => {
    switch (status) {
      case 'good': return 'bg-green-500';
      case 'warning': return 'bg-yellow-500';
      case 'critical': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Enhanced Clearance Dashboard</h2>
        <div className="flex items-center space-x-4">
          <select 
            value={selectedAccount}
            onChange={(e) => setSelectedAccount(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All Accounts">All Accounts</option>
            <option value="Main Account">Main Account</option>
            <option value="Secondary Account">Secondary Account</option>
            <option value="Refund Account">Refund Account</option>
          </select>
        </div>
      </div>

      {/* Daily Balance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="text-center p-6 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center justify-center mb-2">
            <DollarSign className="w-6 h-6 text-blue-600 mr-2" />
            <span className="text-sm font-medium text-blue-800">Daily Debits</span>
          </div>
          <div className="text-2xl font-bold text-blue-600">
            ${clearanceData.dailyBalance.debits.toLocaleString()}
          </div>
        </div>

        <div className="text-center p-6 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center justify-center mb-2">
            <DollarSign className="w-6 h-6 text-green-600 mr-2" />
            <span className="text-sm font-medium text-green-800">Daily Credits</span>
          </div>
          <div className="text-2xl font-bold text-green-600">
            ${clearanceData.dailyBalance.credits.toLocaleString()}
          </div>
        </div>

        <div className="text-center p-6 bg-purple-50 rounded-lg border border-purple-200">
          <div className="flex items-center justify-center mb-2">
            <DollarSign className="w-6 h-6 text-purple-600 mr-2" />
            <span className="text-sm font-medium text-purple-800">Refund Balance</span>
          </div>
          <div className="text-2xl font-bold text-purple-600">
            ${clearanceData.dailyBalance.refundBalance.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Variance Analysis */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Variance Analysis</h3>
        <div className={`p-4 rounded-lg border ${getVarianceColor(clearanceData.dailyBalance.variance)}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              {getVarianceIcon(clearanceData.dailyBalance.variance)}
              <span className="ml-2 font-medium">
                Net Variance: ${Math.abs(clearanceData.dailyBalance.variance).toLocaleString()}
              </span>
            </div>
            <div className="text-sm">
              {clearanceData.dailyBalance.variance < 0 ? 'Below Target' : 'Above Target'}
            </div>
          </div>
        </div>
      </div>

      {/* Account Details */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Account Status</h3>
        <div className="space-y-4">
          {clearanceData.accounts.map((account, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                 onClick={() => alert(`Demo: Clicked on ${account.name}\nBalance: $${account.balance.toLocaleString()}\nVariance: $${account.variance.toLocaleString()}\nStatus: ${account.status}`)}>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-3 ${getCompletenessColor(account.status)}`}></div>
                  <span className="font-medium text-gray-700">{account.name}</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">
                    ${account.balance.toLocaleString()}
                  </div>
                  <div className={`text-sm ${getVarianceColor(account.variance).split(' ')[0]}`}>
                    Variance: ${account.variance.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Completeness Indicators */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Completeness Indicators</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <CheckCircle className="w-6 h-6 text-green-500 mr-2" />
              <span className="text-sm font-medium text-gray-700">Complete</span>
            </div>
            <div className="text-2xl font-bold text-green-600">2</div>
            <div className="text-xs text-gray-500">Accounts</div>
          </div>

          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <AlertCircle className="w-6 h-6 text-yellow-500 mr-2" />
              <span className="text-sm font-medium text-gray-700">Pending</span>
            </div>
            <div className="text-2xl font-bold text-yellow-600">1</div>
            <div className="text-xs text-gray-500">Account</div>
          </div>

          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <AlertCircle className="w-6 h-6 text-red-500 mr-2" />
              <span className="text-sm font-medium text-gray-700">Critical</span>
            </div>
            <div className="text-2xl font-bold text-red-600">0</div>
            <div className="text-xs text-gray-500">Accounts</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedClearanceDashboard;
