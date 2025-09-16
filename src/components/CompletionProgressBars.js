// Completion Progress Bars - Task: 1211368048927806
// Horizontal progress bars showing completion percentages by source

import React from 'react';
import { CheckCircle, AlertCircle, XCircle } from 'lucide-react';
import { completionData } from '../data/mockData';

const CompletionProgressBars = () => {
  const getStatusIcon = (percentage) => {
    if (percentage >= 80) return <CheckCircle className="w-5 h-5 text-green-500" />;
    if (percentage >= 60) return <AlertCircle className="w-5 h-5 text-yellow-500" />;
    return <XCircle className="w-5 h-5 text-red-500" />;
  };

  const getStatusColor = (percentage) => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getStatusText = (percentage) => {
    if (percentage >= 80) return 'On Track';
    if (percentage >= 60) return 'At Risk';
    return 'Behind';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Completion Progress by Source</h2>
        <div className="text-sm text-gray-500">
          Last Updated: {new Date().toLocaleTimeString()}
        </div>
      </div>
      
      <div className="space-y-6">
        {completionData.map((item, index) => (
          <div key={index} className="group">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3">
                <span className="text-sm font-medium text-gray-700 w-20">{item.source}</span>
                {getStatusIcon(item.completed)}
                <span className={`text-xs px-2 py-1 rounded-full ${
                  item.completed >= 80 ? 'bg-green-100 text-green-800' :
                  item.completed >= 60 ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {getStatusText(item.completed)}
                </span>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-gray-900">{item.completed}%</div>
                <div className="text-xs text-gray-500">{item.completed}/{item.total}</div>
              </div>
            </div>
            
            <div className="relative">
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-3 rounded-full transition-all duration-500 ease-out ${getStatusColor(item.completed)}`}
                  style={{ width: `${item.completed}%` }}
                ></div>
              </div>
              
              {/* Hover effect for demo */}
              <div className="absolute inset-0 cursor-pointer group-hover:bg-blue-500 group-hover:bg-opacity-10 rounded-full transition-all duration-200"
                   onClick={() => alert(`Demo: Clicked on ${item.source} progress bar\nStatus: ${getStatusText(item.completed)}\nProgress: ${item.completed}%`)}>
              </div>
            </div>
            
            {/* Progress indicators */}
            <div className="flex justify-between mt-1 text-xs text-gray-500">
              <span>0%</span>
              <span>25%</span>
              <span>50%</span>
              <span>75%</span>
              <span>100%</span>
            </div>
          </div>
        ))}
      </div>
      
      {/* Summary Stats */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-green-600">
              {completionData.filter(item => item.completed >= 80).length}
            </div>
            <div className="text-sm text-gray-600">On Track</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-yellow-600">
              {completionData.filter(item => item.completed >= 60 && item.completed < 80).length}
            </div>
            <div className="text-sm text-gray-600">At Risk</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-red-600">
              {completionData.filter(item => item.completed < 60).length}
            </div>
            <div className="text-sm text-gray-600">Behind</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompletionProgressBars;
