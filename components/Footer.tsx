
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0 text-xs text-gray-400 uppercase tracking-widest">
        <p>
          &copy; {new Date().getFullYear()} ASTRONAUT AI
        </p>
        <div className="flex items-center space-x-6">
          <a href="#" className="hover:text-sky-400 transition-colors">Facebook</a>
          <a href="#" className="hover:text-sky-400 transition-colors">Instagram</a>
          <a href="#" className="hover:text-sky-400 transition-colors">Twitter</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
