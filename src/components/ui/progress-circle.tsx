import React from 'react';
import { cn } from '@/lib/utils';

interface ProgressCircleProps {
  progress: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children?: React.ReactNode;
}

export const ProgressCircle: React.FC<ProgressCircleProps> = ({
  progress,
  size = 'md',
  className,
  children
}) => {
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32'
  };
  
  const strokeWidth = {
    sm: 4,
    md: 6,
    lg: 8
  };
  
  const radius = {
    sm: 28,
    md: 42,
    lg: 56
  };
  
  const circumference = 2 * Math.PI * radius[size];
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className={cn('relative', sizeClasses[size], className)}>
      <svg className="transform -rotate-90 w-full h-full">
        <circle
          cx="50%"
          cy="50%"
          r={radius[size]}
          stroke="hsl(var(--muted))"
          strokeWidth={strokeWidth[size]}
          fill="none"
          className="opacity-20"
        />
        <circle
          cx="50%"
          cy="50%"
          r={radius[size]}
          stroke="hsl(var(--medical-primary))"
          strokeWidth={strokeWidth[size]}
          fill="none"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        {children || (
          <span className="text-sm font-semibold text-foreground">
            {Math.round(progress)}%
          </span>
        )}
      </div>
    </div>
  );
};