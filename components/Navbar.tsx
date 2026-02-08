
import React, { useState, useEffect } from 'react';
import { Search, User, Layers, Sparkles, BookOpen, Briefcase } from 'lucide-react';
import { PageType } from '../types';

interface Props {
  onNavigate: (page: PageType) => void;
  compareCount: number;
}

const Navbar: React.FC<Props> = ({ onNavigate, compareCount }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${isScrolled ? 'glass py-3 shadow-sm' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => onNavigate('home')}
        >
          <div className="w-10 h-10 bg-[#2D2926] rounded-full flex items-center justify-center text-[#D4AF37]">
            <Layers size={20} />
          </div>
          <span className="text-2xl font-bold tracking-tight serif">Vyrora</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-10 text-sm font-medium uppercase tracking-widest text-[#2D2926]/70">
          <button onClick={() => onNavigate('search')} className="hover:text-[#D4AF37] transition-colors flex items-center gap-1">
            <Briefcase size={14} /> Compare
          </button>
          <button className="hover:text-[#D4AF37] transition-colors flex items-center gap-1">
            <BookOpen size={14} /> Ingredients
          </button>
          <button onClick={() => onNavigate('quiz')} className="hover:text-[#D4AF37] transition-colors flex items-center gap-1">
            <Sparkles size={14} /> Skin Quiz
          </button>
          <button className="hover:text-[#D4AF37] transition-colors">Brands</button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-5">
          <button 
            className="p-2 hover:bg-black/5 rounded-full transition-colors"
            onClick={() => onNavigate('search')}
          >
            <Search size={22} />
          </button>
          <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
            <User size={22} />
          </button>
          {compareCount > 0 && (
            <button 
              onClick={() => onNavigate('compare')}
              className="relative p-2 bg-accent/10 rounded-full text-[#D4AF37]"
            >
              <Layers size={22} />
              <span className="absolute -top-1 -right-1 bg-[#2D2926] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {compareCount}
              </span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
