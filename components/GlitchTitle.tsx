
import React from 'react';

interface GlitchTitleProps {
  text: string;
  className?: string;
}

const GlitchTitle: React.FC<GlitchTitleProps> = ({ text, className = "" }) => {
  return (
    <div className={`relative inline-block ${className}`}>
      <span className="relative z-10">{text}</span>
      <span className="absolute top-0 left-0 -z-10 text-red-500 opacity-30 translate-x-1 animate-pulse">{text}</span>
      <span className="absolute top-0 left-0 -z-20 text-blue-500 opacity-30 -translate-x-1 animate-pulse">{text}</span>
    </div>
  );
};

export default GlitchTitle;
