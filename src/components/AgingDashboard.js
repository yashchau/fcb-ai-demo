// Aging Dashboard with Drill-Down - Task: 1211367962082822
// Interactive pie chart with drill-down functionality

import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { X, AlertTriangle } from 'lucide-react';
import { agingData, agingDetails } from '../data/mockData';

const AgingDashboard = () => {
  const [selectedBucket, setSelectedBucket] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const COLORS = ['#10B981', '#F59E0B', '#EF4444'];

  const handlePieClick = (data) => {
    if (data && data.bucket) {
      setSelectedBucket(data.bucket);
      setShowModal(true);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedBucket(null);
  };

  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontSize={12}
        fontWeight="bold"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Aging Analysis Dashboard</h2>
          <div className="flex items-center space-x-4">
            <select className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>All Accounts</option>
              <option>ACAR</option>
              <option>CBS</option>
              <option>CFIL</option>
              <option>FISERV</option>
              <option>JAX</option>
              <option>LOANIQ</option>
              <option>Strategy</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pie Chart */}
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={agingData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={renderCustomizedLabel}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="count"
                  onClick={handlePieClick}
                  style={{ cursor: 'pointer' }}
                >
                  {agingData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={COLORS[index % COLORS.length]}
                      style={{ cursor: 'pointer' }}
                    />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value, name) => [`${value} accounts`, name]}
                  labelStyle={{ color: '#374151' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend and Stats */}
          <div className="space-y-4">
            <div className="text-lg font-medium text-gray-700 mb-4">Aging Buckets</div>
            {agingData.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                   onClick={() => handlePieClick(item)}>
                <div className="flex items-center">
                  <div 
                    className="w-4 h-4 rounded-full mr-3" 
                    style={{ backgroundColor: COLORS[index] }}
                  ></div>
                  <span className="font-medium text-gray-700">{item.bucket}</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">{item.count}</div>
                  <div className="text-sm text-gray-500">{item.percentage}%</div>
                </div>
              </div>
            ))}
            
            {/* Summary Stats */}
            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-green-600">
                    {agingData.reduce((sum, item) => sum + item.count, 0)}
                  </div>
                  <div className="text-sm text-gray-600">Total Accounts</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-red-600">
                    {agingData.filter(item => item.bucket !== 'Current').reduce((sum, item) => sum + item.count, 0)}
                  </div>
                  <div className="text-sm text-gray-600">Overdue</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Drill-Down Modal */}
      {showModal && selectedBucket && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-96 overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800">
                {selectedBucket} - Account Details
              </h3>
              <button 
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto max-h-80">
              <div className="space-y-3">
                {agingDetails[selectedBucket]?.map((detail, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="font-medium text-gray-700">{detail.account}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">
                        ${detail.amount.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-500">
                        {detail.days} days
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {selectedBucket !== 'Current' && (
                <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-center">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2" />
                    <span className="text-sm text-yellow-800">
                      These accounts require immediate attention
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AgingDashboard;
