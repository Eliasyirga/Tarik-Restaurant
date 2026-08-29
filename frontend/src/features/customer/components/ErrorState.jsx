import React from 'react';
import { AlertCircle, RefreshCcw } from 'lucide-react';

const ErrorState = ({ onRetry, message = "We couldn't load the menu right now." }) => {
  return (
    <div className="py-24 max-w-lg mx-auto text-center px-4 space-y-4">
      <div className="w-16 h-16 rounded-3xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center mx-auto shadow-sm">
        <AlertCircle className="w-8 h-8" />
      </div>
      <h2 className="text-xl font-serif font-bold text-[#0B3B24]">Unable to Load Menu</h2>
      <p className="text-xs sm:text-sm text-[#5F6B63] max-w-sm mx-auto leading-relaxed">
        {message} Please check your connection and try again.
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-2 inline-flex items-center gap-2 px-6 py-3 bg-[#14532D] hover:bg-[#0B3B24] text-white text-xs font-bold rounded-xl transition shadow-md"
        >
          <RefreshCcw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
};

export default ErrorState;
