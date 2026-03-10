import React from 'react';
import { Skeleton } from '../ui/skeleton';

const LoadingSkeleton = () => {
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-4">
      <Skeleton className="h-12 w-[250px] bg-zinc-800" />
      <Skeleton className="h-[400px] w-full bg-zinc-800" />
    </div>
  );
};

export default LoadingSkeleton;