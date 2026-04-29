import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-gray-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* 1. Brand Section */}
          <div className="col-span-1 md:col-span-1">
            <span className="text-xl font-bold tracking-tighter text-white">
              TIME<span className="text-blue-500">COMPLEXITY</span>
            </span>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Algorithms ko samajhna aur unhe optimize karna ab hua aasaan. 
              Behtar code likhein, behtar perform karein.
            </p>
          </div>

          {/* 2. Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Platform</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition">Code Analyzer</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Complexity Chart</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Sorting Visualizer</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Documentation</a></li>
            </ul>
          </div>

          {/* 3. Resources */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition">Big O Cheatsheet</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Blog</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Open Source</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Privacy Policy</a></li>
            </ul>
          </div>

          {/* 4. Newsletter Section */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Stay Updated</h3>
            <p className="text-sm text-gray-400 mb-4">Naye algorithms aur optimization tips ke liye subscribe karein.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full bg-slate-900 border border-slate-700 rounded-l-lg px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-r-lg text-sm font-bold transition">
                Go
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-gray-500">
            &copy; 2026 TimeComplexity Analyzer. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {/* Social Icons Placeholder */}
            <a href="#" className="text-gray-500 hover:text-white transition">GitHub</a>
            <a href="#" className="text-gray-500 hover:text-white transition">Twitter</a>
            <a href="#" className="text-gray-500 hover:text-white transition">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;