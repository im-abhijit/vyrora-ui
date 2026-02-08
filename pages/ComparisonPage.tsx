
import React, { useState, useEffect } from 'react';
import { Ingredient, Product, PageType } from '../types';
import { getComparisonVerdict, AIComparisonResult } from '../services/geminiService';
import { X, Sparkles, HelpCircle, ChevronDown, ChevronUp, CheckCircle } from 'lucide-react';

interface Props {
  products: Product[];
  onNavigate: (page: PageType) => void;
  onRemoveProduct: (id: string) => void;
}

const ComparisonPage: React.FC<Props> = ({ products, onNavigate, onRemoveProduct }) => {
  const [aiResult, setAiResult] = useState<AIComparisonResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAllIngredients, setShowAllIngredients] = useState(false);
  const formatPrice = (value: string | number | null | undefined) => {
    const num = Number(value);
    if (Number.isFinite(num)) return num.toFixed(2);
    if (value) return String(value);
    return '0.00';
  };
  const formatRating = (value: number | null | undefined) => {
    if (typeof value === 'number' && Number.isFinite(value)) return value.toFixed(1);
    return null;
  };
  const fallbackIngredient: Ingredient = {
    name: 'Ingredients not provided',
    purpose: 'Unknown',
    description: 'No ingredient list is available.',
    safety: 'Caution',
    category: 'Other',
  };
  const getIngredientsForProduct = (product: Product) => {
    return product.ingredients.length > 0 ? product.ingredients : [fallbackIngredient];
  };

  useEffect(() => {
    if (products.length >= 2) {
      setLoading(true);
      getComparisonVerdict(products).then(res => {
        setAiResult(res);
        setLoading(false);
      });
    } else {
      setAiResult(null);
      setLoading(false);
    }
  }, [products]);

  if (products.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-32 text-center">
        <h2 className="text-3xl font-bold serif mb-6">Your comparison is empty</h2>
        <p className="text-[#2D2926]/60 mb-8">Select products from our catalog to start a detailed ingredient analysis.</p>
        <button 
          onClick={() => onNavigate('search')}
          className="bg-[#2D2926] text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-black transition-all"
        >
          Browse Products
        </button>
      </div>
    );
  }

  const allIngredients = Array.from(
    new Set(products.flatMap(p => getIngredientsForProduct(p).map(i => i.name)))
  );
  const INITIAL_COUNT = 5;
  const displayedIngredients = showAllIngredients ? allIngredients : allIngredients.slice(0, INITIAL_COUNT);

  // Helper to format markdown-ish text (simple replacement for bullets/bold)
  const formatAnalysis = (text: string) => {
    return text.split('\n').map((line, i) => {
      if (line.trim().startsWith('#')) return <h3 key={i} className="text-xl font-bold serif mt-6 mb-3 text-[#2D2926]">{line.replace(/#/g, '').trim()}</h3>;
      if (line.trim().startsWith('*') || line.trim().startsWith('-')) return <li key={i} className="ml-4 mb-1 list-disc">{line.trim().substring(1).trim()}</li>;
      return <p key={i} className="mb-3 text-[#2D2926]/80">{line}</p>;
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-in fade-in duration-500">
      {/* Header Grid */}
      <div className={`grid gap-4 md:gap-6 mb-12`} style={{ gridTemplateColumns: `repeat(${products.length}, minmax(0, 1fr))` }}>
        {products.map(p => (
          <div key={p.id} className="relative group">
            <button 
              onClick={() => onRemoveProduct(p.id)}
              className="absolute -top-3 -right-3 p-1.5 bg-white shadow-md rounded-full text-[#2D2926]/40 hover:text-red-500 transition-colors z-10"
            >
              <X size={16} />
            </button>
            <div className="bg-white rounded-[2rem] p-4 md:p-6 border border-accent/10 shadow-sm transition-all hover:shadow-md h-full">
              <img src={p.image} className="w-full aspect-square object-cover rounded-2xl mb-4" alt={p.name} />
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-1 block">{p.brand}</span>
              <h3 className="font-bold text-xs md:text-sm leading-tight mb-2 h-8 overflow-hidden">{p.name}</h3>
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm md:text-base">₹{formatPrice(p.price_mrp ?? p.price)}</span>
                {formatRating(p.rating) && (
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#2D2926]/40">
                    {formatRating(p.rating)}
                    {p.review_count ? ` (${p.review_count})` : ''}
                  </span>
                )}
              </div>
              <div className="mt-3 space-y-1 text-[10px] font-semibold uppercase tracking-widest text-[#2D2926]/40">
                <div>{p.category || 'Category N/A'}</div>
                <div>{p.size || 'Size N/A'}</div>
                <div>{p.variant || 'Variant N/A'}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Expert Analysis Section */}
      <section className="mb-20">
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-accent/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 blur-[120px] rounded-full -mr-20 -mt-20"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-[#2D2926] p-2 rounded-xl text-[#D4AF37]">
                <Sparkles size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold serif uppercase tracking-tight">AI Clinical Insight</h2>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#2D2926]/40">Dermatologist-Grade Product Matching</p>
              </div>
            </div>

            {loading ? (
              <div className="space-y-4">
                <p className="text-sm text-[#2D2926]/60">Generating AI review insights...</p>
                <div className="h-4 bg-[#FAF9F6] rounded-full w-3/4 animate-pulse"></div>
                <div className="h-4 bg-[#FAF9F6] rounded-full w-full animate-pulse"></div>
                <div className="h-4 bg-[#FAF9F6] rounded-full w-5/6 animate-pulse"></div>
                <div className="h-4 bg-[#FAF9F6] rounded-full w-2/3 animate-pulse"></div>
              </div>
            ) : aiResult ? (
              <div className="max-w-none text-[#2D2926]/90 leading-relaxed">
                {formatAnalysis(aiResult.analysis)}
              </div>
            ) : (
              <p className="text-[#2D2926]/60">Add at least 2 products to trigger the clinical AI comparison engine.</p>
            )}
          </div>
        </div>
      </section>

      {/* Suitability Score Section - Powered by LLM */}
      <section className="mb-20">
        <h2 className="text-xl font-bold serif mb-8 px-4 border-l-4 border-[#D4AF37]">AI Clinical Suitability Scores</h2>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <p className="text-sm text-[#2D2926]/60 md:col-span-2 lg:col-span-4">Preparing AI scoring panel...</p>
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-white rounded-3xl p-8 border border-accent/10 h-64 animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {['oily', 'dry', 'sensitive', 'acneProne'].map(type => (
              <div key={type} className="bg-white rounded-3xl p-8 border border-accent/10 shadow-sm">
                <h4 className="font-bold text-sm uppercase tracking-widest mb-6 text-center">
                  {type === 'acneProne' ? 'Acne Prone' : type.charAt(0).toUpperCase() + type.slice(1)} Types
                </h4>
                <div className="space-y-6">
                  {products.map(p => {
                    const fallbackScore = p.suitability_score?.[type as keyof typeof p.suitability_score];
                    const match = aiResult?.suitabilityScores?.find(entry => entry.productId === p.id);
                    const score = typeof match?.[type as keyof typeof match] === 'number'
                      ? (match?.[type as keyof typeof match] as number)
                      : typeof fallbackScore === 'number'
                        ? fallbackScore
                        : 0;
                    return (
                      <div key={p.id}>
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter mb-2">
                          <span className="truncate w-24">{p.brand}</span>
                          <span>{score}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-[#FAF9F6] rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-[#D4AF37] rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${score}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Ingredient Matrix with 5-ingredient limit */}
      <section className="mb-20">
        <div className="flex items-center justify-between mb-8 px-4 border-l-4 border-[#D4AF37]">
          <h2 className="text-xl font-bold serif">Formula Breakdown</h2>
          <span className="text-xs font-bold text-[#2D2926]/40 uppercase tracking-widest">{allIngredients.length} Total Ingredients</span>
        </div>
        
        <div className="bg-white rounded-[2rem] border border-accent/10 overflow-hidden shadow-sm transition-all duration-500">
          <div className="grid grid-cols-[150px_1fr] md:grid-cols-[300px_1fr] border-b border-accent/10 bg-[#FAF9F6]">
            <div className="p-6 text-[10px] font-bold uppercase tracking-widest text-[#2D2926]/40">Active Composition</div>
            <div className={`grid`} style={{ gridTemplateColumns: `repeat(${products.length}, minmax(0, 1fr))` }}>
              {products.map(p => (
                <div key={p.id} className="p-6 text-center text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] border-l border-accent/5 truncate">{p.brand}</div>
              ))}
            </div>
          </div>

          {displayedIngredients.map((ingName, idx) => (
            <div key={ingName} className={`grid grid-cols-[150px_1fr] md:grid-cols-[300px_1fr] border-b border-accent/5 last:border-0 ${idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF9F6]/20'}`}>
              <div className="p-6 flex flex-col justify-center">
                <span className="font-bold text-sm block mb-1">{ingName}</span>
                <div className="flex items-center gap-1.5 cursor-help group relative">
                  <HelpCircle size={10} className="text-[#2D2926]/40" />
                  <span className="text-[9px] text-[#2D2926]/40 uppercase font-bold tracking-widest">View Profile</span>
                </div>
              </div>
              <div className={`grid`} style={{ gridTemplateColumns: `repeat(${products.length}, minmax(0, 1fr))` }}>
                {products.map(p => {
                  const ingredient = getIngredientsForProduct(p).find(i => i.name === ingName);
                  return (
                    <div key={p.id} className="p-6 border-l border-accent/5 flex flex-col items-center justify-center text-center">
                      {ingredient ? (
                        <div className="flex flex-col items-center">
                          <div className={`w-2 h-2 rounded-full mb-2 ${
                            ingredient.safety === 'Safe' ? 'bg-green-400' : 
                            ingredient.safety === 'Caution' ? 'bg-yellow-400' : 'bg-red-400'
                          }`}></div>
                          <span className="text-[10px] font-medium text-[#2D2926]/60">{ingredient.purpose}</span>
                        </div>
                      ) : (
                        <span className="text-[#2D2926]/10">—</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {allIngredients.length > INITIAL_COUNT && (
            <div className="p-8 text-center bg-[#FAF9F6]/30">
              <button 
                onClick={() => setShowAllIngredients(!showAllIngredients)}
                className="inline-flex items-center gap-2 px-8 py-3 bg-white border border-accent/10 rounded-full text-xs font-bold uppercase tracking-widest hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all shadow-sm"
              >
                {showAllIngredients ? (
                  <><ChevronUp size={16} /> Show Less Ingredients</>
                ) : (
                  <><ChevronDown size={16} /> Show {allIngredients.length - INITIAL_COUNT} More Ingredients</>
                )}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ComparisonPage;
