import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <Loader2 className="h-12 w-12 text-primary-500 animate-spin" />
      <h2 className="mt-4 text-xl font-medium text-gray-700">Loading...</h2>
    </div>
  );
};

export default LoadingScreen;