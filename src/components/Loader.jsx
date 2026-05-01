import React from 'react';
import { Loader2 } from 'lucide-react';

export const Loader = () => {
  return (
    <div className="flex justify-center items-center p-8">
      <Loader2 className="w-8 h-8 text-primary animate-spin" />
    </div>
  );
};

export const FullPageLoader = () => {
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-base-100/80 backdrop-blur-sm z-50">
      <Loader2 className="w-12 h-12 text-primary animate-spin" />
    </div>
  );
};
