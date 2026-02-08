
import React, { useState } from 'react';
// Added Sparkles to the list of imports from lucide-react
import { Search, ChevronRight, CheckCircle, Shield, Droplets, Zap, Sparkles } from 'lucide-react';
import { PageType } from '../types';

interface Props {
  onNavigate: (page: PageType) => void;
  onSearch: (query: string) => void;
}

const HomePage: React.FC<Props> = ({ onNavigate, onSearch }) => {
  const [query, setQuery] = useState('');

  const comparisons = [
    { name: 'Minimalist vs The Ordinary', img: 'https://picsum.photos/seed/comp1/100/100', tags: ['Budget Friendly', 'Niacinamide Focus'] },
    { name: 'Cetaphil vs CeraVe', img: 'https://picsum.photos/seed/comp2/100/100', tags: ['Dermat Recommended', 'Sensitive Skin'] },
    { name: 'Neutrogena vs Dot & Key', img: 'https://picsum.photos/seed/comp3/100/100', tags: ['Sun Protection', 'Hydration'] },
    { name: 'La Roche-Posay vs Vichy', img: 'https://picsum.photos/seed/comp4/100/100', tags: ['Premium', 'Acne Repair'] },
  ];

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Abstract Skincare BG */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-10"
            alt="background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF9F6]/50 via-transparent to-[#FAF9F6]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 serif leading-tight">
            Compare Beauty by <br />
            <span className="text-[#D4AF37]">Ingredients</span>, Not Hype
          </h1>
          <p className="text-lg md:text-xl text-[#2D2926]/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Discover what really works for your skin using intelligent ingredient comparison and dermatology-backed data.
          </p>

          <form 
            onSubmit={(e) => { e.preventDefault(); onSearch(query); }}
            className="relative max-w-2xl mx-auto mb-8"
          >
            <div className="glass rounded-full p-2 flex items-center shadow-xl border border-accent/20">
              <div className="pl-6 pr-3 text-[#2D2926]/40">
                <Search size={24} />
              </div>
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any product (e.g., Niacinamide serum, Cetaphil)"
                className="bg-transparent w-full py-4 text-lg focus:outline-none"
              />
              <button 
                type="submit"
                className="bg-[#2D2926] text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-black transition-all transform hover:scale-105"
              >
                Search
              </button>
            </div>
          </form>

          <div className="flex items-center justify-center gap-6">
            <button 
              onClick={() => onNavigate('search')}
              className="text-sm font-bold uppercase tracking-widest flex items-center gap-2 group"
            >
              Start Comparing <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <div className="h-4 w-px bg-accent/20"></div>
            <button 
              onClick={() => onNavigate('quiz')}
              className="text-sm font-bold uppercase tracking-widest flex items-center gap-2 group text-[#D4AF37]"
            >
              Take Skin Quiz <Sparkles size={18} className="group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Popular Comparisons */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold serif mb-2">Popular Comparisons</h2>
              <p className="text-[#2D2926]/60">See how top-selling products stack up against each other.</p>
            </div>
            <button className="text-xs font-bold uppercase tracking-widest underline underline-offset-8">View All</button>
          </div>

          <div className="flex gap-8 overflow-x-auto no-scrollbar pb-10">
            {comparisons.map((c, idx) => (
              <div 
                key={idx} 
                className="min-w-[320px] glass rounded-3xl p-6 border border-accent/10 hover:shadow-xl transition-all cursor-pointer group"
                onClick={() => onNavigate('search')}
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex -space-x-4">
                    <img src={c.img} className="w-16 h-16 rounded-2xl object-cover border-4 border-white shadow-sm" alt="product1" />
                    <img src={c.img} className="w-16 h-16 rounded-2xl object-cover border-4 border-white shadow-sm" alt="product2" />
                  </div>
                  <div className="bg-[#FAF9F6] p-2 rounded-full">
                    <Zap size={16} className="text-[#D4AF37]" />
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-4 group-hover:text-[#D4AF37] transition-colors">{c.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {c.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase font-bold tracking-widest px-2 py-1 bg-[#FAF9F6] border border-accent/10 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="text-center md:text-left">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-md flex items-center justify-center mb-6 mx-auto md:mx-0">
                <CheckCircle className="text-[#D4AF37]" size={28} />
              </div>
              <h4 className="font-bold text-xl mb-4">Ingredient Intelligence</h4>
              <p className="text-sm text-[#2D2926]/60 leading-relaxed">
                Break down complex scientific labels into simple, understandable benefits for your skin.
              </p>
            </div>
            <div className="text-center md:text-left">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-md flex items-center justify-center mb-6 mx-auto md:mx-0">
                <Shield className="text-[#D4AF37]" size={28} />
              </div>
              <h4 className="font-bold text-xl mb-4">Safety Indicators</h4>
              <p className="text-sm text-[#2D2926]/60 leading-relaxed">
                Identify potential irritants, fragrances, and alcohols before they touch your face.
              </p>
            </div>
            <div className="text-center md:text-left">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-md flex items-center justify-center mb-6 mx-auto md:mx-0">
                <Droplets className="text-[#D4AF37]" size={28} />
              </div>
              <h4 className="font-bold text-xl mb-4">Smart Skin Matching</h4>
              <p className="text-sm text-[#2D2926]/60 leading-relaxed">
                Algorithms matched with dermatology research to find products for your unique skin type.
              </p>
            </div>
            <div className="text-center md:text-left">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-md flex items-center justify-center mb-6 mx-auto md:mx-0">
                <Zap className="text-[#D4AF37]" size={28} />
              </div>
              <h4 className="font-bold text-xl mb-4">Price Transparency</h4>
              <p className="text-sm text-[#2D2926]/60 leading-relaxed">
                Compare price per ml and efficacy to ensure you're getting the best value for your budget.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
