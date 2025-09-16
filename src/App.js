// Main App component integrating all dashboard components
import React from 'react';
import Dashboard from './components/Dashboard';
import LoadStatusCharts from './components/LoadStatusCharts';
import CompletionProgressBars from './components/CompletionProgressBars';
import AgingDashboard from './components/AgingDashboard';
import EnhancedClearanceDashboard from './components/EnhancedClearanceDashboard';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Dashboard */}
      <Dashboard />
      
      {/* Additional Components for Demo */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Load Status Charts */}
          <LoadStatusCharts />
          
          {/* Completion Progress Bars */}
          <CompletionProgressBars />
          
          {/* Aging Dashboard */}
          <AgingDashboard />
          
          {/* Enhanced Clearance Dashboard */}
          <EnhancedClearanceDashboard />
        </div>
      </div>
    </div>
  );
}

export default App;
