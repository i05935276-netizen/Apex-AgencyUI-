
import React from 'react';

const MeshBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
      {/* Primary Deep Sea Blue Bloom */}
      <div className="absolute top-[-10%] left-[-5%] w-[60vw] h-[60vw] bg-blue-900/20 blur-[120px] rounded-full animate-mesh"></div>
      
      {/* Secondary Deep Sea Blue Bloom */}
      <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-blue-800/15 blur-[100px] rounded-full animate-mesh" style={{ animationDelay: '-5s' }}></div>
      
      {/* Tertiary Midnight Bloom */}
      <div className="absolute top-[20%] right-[10%] w-[40vw] h-[40vw] bg-indigo-900/10 blur-[140px] rounded-full animate-mesh" style={{ animationDelay: '-10s' }}></div>
      
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-[#0a0a0c]/80"></div>
      
      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      ></div>
    </div>
  );
};

export default MeshBackground;
