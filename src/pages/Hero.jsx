import React from 'react';

const Hero = () => {
  return (
    <div className="relative bg-slate-900 bg-grid-white/[0.05] overflow-hidden">
      {/* Background Glow Effects */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-32 md:pb-40 relative z-10">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
              New:Powered Analyzer
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
            Stop Guessing Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              Time Complexity
            </span>
          </h1>

          {/* Subheading */}
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-10 leading-relaxed">
            Apne code ko paste karein aur instantly uska Big O notation jaaniye. 
            Optimized algorithms likhein aur apne code ki performance ko visualize karein.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(37,99,235,0.4)]">
              Analyze Your Code
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl border border-slate-700 transition-all">
              View Documentation
            </button>
          </div>

          {/* Stats / Features Brief */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-slate-800 pt-10">
            <div>
              <p className="text-2xl font-bold text-white">O(n log n)</p>
              <p className="text-sm text-gray-500">Fast Sorting</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">99.9%</p>
              <p className="text-sm text-gray-500">Accuracy</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">Real-time</p>
              <p className="text-sm text-gray-500">Visualization</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">15+ </p>
              <p className="text-sm text-gray-500">Languages</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;