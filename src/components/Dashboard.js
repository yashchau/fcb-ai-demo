// ARC Dashboard UI Setup - Task: 1211367962724426
// Main dashboard component with ARC blue header styling

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { loadStatusData, completionData, agingData, clearanceData } from '../data/mockData';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* ARC Blue Header */}
      <header className="bg-blue-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold">ARC Dashboard</h1>
              <span className="ml-4 px-3 py-1 bg-blue-500 rounded-full text-sm">
                FCB AI Demo
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm">Last Updated: {new Date().toLocaleString()}</span>
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {/* Load Status Pie Charts */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Load Status - Daily Clearance</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={loadStatusData.dailyClearance}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {loadStatusData.dailyClearance.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Roll Forward Chart */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Load Status - Roll Forward</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={loadStatusData.rollForward}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {loadStatusData.rollForward.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Completion Progress Bars */}
          <div className="bg-white rounded-lg shadow-md p-6 lg:col-span-2">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Completion Progress by Source</h2>
            <div className="space-y-4">
              {completionData.map((item, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-20 text-sm font-medium text-gray-700">{item.source}</div>
                  <div className="flex-1 bg-gray-200 rounded-full h-6">
                    <div
                      className="h-6 rounded-full flex items-center justify-end pr-2"
                      style={{
                        width: `${item.completed}%`,
                        backgroundColor: item.completed >= 80 ? '#10B981' : item.completed >= 60 ? '#F59E0B' : '#EF4444'
                      }}
                    >
                      <span className="text-xs text-white font-medium">{item.completed}%</span>
                    </div>
                  </div>
                  <div className="w-16 text-sm text-gray-600">{item.completed}/{item.total}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Aging Dashboard */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Aging Analysis</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={agingData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {agingData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {agingData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm text-gray-700">{item.bucket}</span>
                  </div>
                  <span className="text-sm font-medium">{item.count} ({item.percentage}%)</span>
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced Clearance Dashboard */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Daily Balance Overview</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">${clearanceData.dailyBalance.debits.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Debits</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">${clearanceData.dailyBalance.credits.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Credits</div>
                </div>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="text-lg font-semibold text-yellow-600">
                  Variance: ${Math.abs(clearanceData.dailyBalance.variance).toLocaleString()}
                </div>
                <div className="flex items-center justify-center mt-1">
                  {clearanceData.dailyBalance.variance < 0 ? (
                    <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                  ) : (
                    <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                  )}
                  <span className="text-sm text-gray-600">
                    {clearanceData.dailyBalance.variance < 0 ? 'Below Target' : 'Above Target'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
