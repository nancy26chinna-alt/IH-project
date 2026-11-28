import React from 'react';

type Props = {
  children: React.ReactNode;
  className?: string;
};

export const ResponsiveContainer: React.FC<Props> = ({ children, className = '' }) => (
  <div
    className={`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}
  >
    {children}
  </div>
);

