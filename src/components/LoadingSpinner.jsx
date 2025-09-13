import React from 'react';
import { BarChart3 } from 'lucide-react';

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="animate-spin">
        <BarChart3 className="w-8 h-8 text-primary" />
      </div>
      <p className="text-sm text-gray-600">Loading BONK data...</p>
    </div>
  );
};

export default LoadingSpinner;