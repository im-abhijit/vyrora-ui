
import React from 'react';
import { PageType } from '../types';
import { ChevronRight, ArrowLeft, Sparkles, CheckCircle } from 'lucide-react';

interface Props {
  onNavigate: (page: PageType) => void;
}

const SkinQuiz: React.FC<Props> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20 flex flex-col items-center justify-center min-h-[70vh] text-center">
      <div className="w-24 h-24 bg-[#FAF9F6] rounded-full flex items-center justify-center mx-auto mb-8 text-[#D4AF37]">
        <Sparkles size={48} />
      </div>
      <h2 className="text-4xl font-bold serif mb-6">Skin Quiz Coming Soon</h2>
      <p className="text-lg text-[#2D2926]/60 mb-10 max-w-md mx-auto leading-relaxed">
        We are temporarily disabling the quiz while we refine the experience.
      </p>
      <div className="flex flex-col gap-4 max-w-xs mx-auto">
        <button 
          onClick={() => onNavigate('search')}
          className="w-full bg-[#2D2926] text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-sm shadow-xl hover:bg-black transition-all"
        >
          Browse Products
        </button>
        <button 
          onClick={() => onNavigate('home')}
          className="text-xs font-bold uppercase tracking-widest text-[#2D2926]/40 hover:text-[#2D2926] transition-colors"
        >
          Back Home
        </button>
      </div>
    </div>
  );
};

export default SkinQuiz;
