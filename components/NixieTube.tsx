
import React from 'react';

interface NixieTubeProps {
  value: string;
}

const NixieTube: React.FC<NixieTubeProps> = ({ value }) => {
  return (
    <div className="flex items-center space-x-2 bg-black/50 p-4 rounded-lg border border-gray-800 shadow-inner">
      {value.split('').map((char, idx) => (
        <div 
          key={idx}
          className={`
            w-10 h-16 flex items-center justify-center 
            text-3xl digital-font nixie-glow
            ${char === '.' ? 'w-4' : 'bg-[#1a0f00] border border-[#3d2400] rounded'}
            text-[#ff5500]
          `}
        >
          {char}
        </div>
      ))}
    </div>
  );
};

export default NixieTube;
