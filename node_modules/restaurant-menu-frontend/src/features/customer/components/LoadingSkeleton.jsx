import React from 'react';

const LoadingSkeleton = () => {
  return (
    <div className="space-y-8 animate-pulse p-4 sm:p-6 max-w-6xl mx-auto">
      {/* Header Skeleton */}
      <div className="p-6 bg-white rounded-3xl border border-slate-200 space-y-3">
        <div className="h-4 bg-slate-200 rounded-md w-1/4" />
        <div className="h-8 bg-slate-200 rounded-lg w-1/2" />
        <div className="h-3 bg-slate-200 rounded-md w-3/4" />
      </div>

      {/* Category Pills Skeleton */}
      <div className="flex gap-2.5 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-10 bg-slate-200 rounded-xl w-28 flex-shrink-0" />
        ))}
      </div>

      {/* Food Cards Grid Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="p-4 bg-white rounded-2xl border border-slate-200 space-y-3">
            <div className="h-28 bg-slate-200 rounded-xl w-full" />
            <div className="h-4 bg-slate-200 rounded w-2/3" />
            <div className="h-3 bg-slate-200 rounded w-full" />
            <div className="flex justify-between items-center pt-2">
              <div className="h-5 bg-slate-200 rounded w-16" />
              <div className="h-8 bg-slate-200 rounded-xl w-16" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoadingSkeleton;
