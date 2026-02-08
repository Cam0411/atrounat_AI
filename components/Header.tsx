
import React, { useState, useEffect } from 'react';

const Logo: React.FC = () => (
    <a href="#" className="flex items-center justify-center w-10 h-10 group">
        <span className="font-black text-3xl tracking-tighter text-white">A</span>
    </a>
);

const NavLink: React.FC<{href: string; children: React.ReactNode; isScrolled: boolean; activeSection: string}> = ({ href, children, isScrolled, activeSection }) => {
    const targetId = href.substring(1); // remove '#'
    const isActive = activeSection === targetId;
    const baseClasses = 'text-sm font-bold tracking-widest uppercase transition-colors duration-300';
    const activeClasses = 'text-sky-400';
    const inactiveClasses = isScrolled 
        ? 'text-gray-300 hover:text-sky-400' 
        : 'text-gray-200 hover:text-white';

    return (
        <a href={href} className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}>
            {children}
        </a>
    );
};

const NavButton: React.FC<{onClick: () => void; children: React.ReactNode; isScrolled: boolean; targetId: string; activeSection: string}> = ({ onClick, children, isScrolled, targetId, activeSection }) => {
    const isActive = activeSection === targetId;
    const baseClasses = 'text-sm font-bold tracking-widest uppercase transition-colors duration-300';
    const activeClasses = 'text-sky-400';
    const inactiveClasses = isScrolled 
        ? 'text-gray-300 hover:text-sky-400' 
        : 'text-gray-200 hover:text-white';
    
    return (
        <button onClick={onClick} className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}>
            {children}
        </button>
    );
};


const Header: React.FC<{ onContactClick: () => void; activeSection: string; }> = ({ onContactClick, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // A larger threshold to make sure the header changes after the hero section
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/80 backdrop-blur-md shadow-lg shadow-black/20' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center p-6 md:p-8">
        <div>
           {/* Placeholder for future brand name */}
        </div>
        <div className="flex items-center space-x-8">
            <div className="hidden md:flex items-center space-x-8">
                <NavLink href="#du-an" isScrolled={isScrolled} activeSection={activeSection}>Dự Án</NavLink>
                <NavLink href="#bao-gia" isScrolled={isScrolled} activeSection={activeSection}>Báo Giá</NavLink>
                <NavButton onClick={onContactClick} isScrolled={isScrolled} targetId="lien-he" activeSection={activeSection}>Liên Hệ</NavButton>
            </div>
            <Logo />
        </div>
      </div>
    </header>
  );
};

export default Header;