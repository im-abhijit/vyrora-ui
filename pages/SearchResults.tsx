
import React, { useMemo, useState } from 'react';
import { PageType, Product } from '../types';
import { SlidersHorizontal, Plus, Check, Info } from 'lucide-react';

interface Props {
  query: string;
  products: Product[];
  onNavigate: (page: PageType, id?: string) => void;
  onSelectProduct: (id: string) => void;
  selectedIds: string[];
}

const SearchResults: React.FC<Props> = ({ query, products, onNavigate, onSelectProduct, selectedIds }) => {
  const [activeSkinType, setActiveSkinType] = useState<string | null>(null);
  const [activeConcern, setActiveConcern] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchQuery = p.name.toLowerCase().includes(query.toLowerCase()) || p.brand.toLowerCase().includes(query.toLowerCase());
      const matchSkin = activeSkinType ? p.compatibility[activeSkinType.toLowerCase() as keyof typeof p.compatibility] > 70 : true;
      const matchConcern = activeConcern ? p.concernMatch[activeConcern.toLowerCase() as keyof typeof p.concernMatch] > 70 : true;
      return matchQuery && matchSkin && matchConcern;
    });
  }, [products, query, activeSkinType, activeConcern]);

  const filters = {
    skinType: ['Oily', 'Dry', 'Combination', 'Sensitive'],
    concerns: ['Acne', 'Brightening', 'Anti-Aging', 'Hydration'],
  };

  const formatPrice = (value: string | number | null | undefined) => {
    const num = Number(value);
    if (Number.isFinite(num)) return num.toFixed(2);
    if (value) return String(value);
    return '0.00';
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 space-y-10 shrink-0">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <SlidersHorizontal size={18} />
              <h3 className="font-bold text-sm uppercase tracking-widest">Filters</h3>
            </div>
            
            <div className="space-y-8">
              <div>
                <h4 className="font-semibold text-sm mb-4">Skin Type</h4>
                <div className="flex flex-wrap gap-2">
                  {filters.skinType.map(t => (
                    <button 
                      key={t}
                      onClick={() => setActiveSkinType(activeSkinType === t ? null : t)}
                      className={`px-3 py-2 rounded-full text-xs font-medium transition-all ${activeSkinType === t ? 'bg-[#2D2926] text-white' : 'bg-white border border-accent/10 hover:border-accent'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-sm mb-4">Main Concern</h4>
                <div className="flex flex-wrap gap-2">
                  {filters.concerns.map(c => (
                    <button 
                      key={c}
                      onClick={() => setActiveConcern(activeConcern === c ? null : c)}
                      className={`px-3 py-2 rounded-full text-xs font-medium transition-all ${activeConcern === c ? 'bg-[#2D2926] text-white' : 'bg-white border border-accent/10 hover:border-accent'}`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-accent/10">
                <button 
                  onClick={() => { setActiveSkinType(null); setActiveConcern(null); }}
                  className="text-xs font-bold uppercase tracking-widest text-[#2D2926]/40 hover:text-[#2D2926]"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-grow">
          <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-accent/10">
            <h2 className="text-xl font-bold">
              {filteredProducts.length} Results {query && <span className="text-[#2D2926]/40 font-normal">for "{query}"</span>}
            </h2>
            <div className="flex items-center gap-2 text-sm text-[#2D2926]/60">
              Sort by: <span className="font-bold text-[#2D2926]">Popularity</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => {
              const isSelected = selectedIds.includes(product.id);
              return (
                <div 
                  key={product.id}
                  className="bg-white rounded-3xl overflow-hidden group border border-transparent hover:border-accent/10 hover:shadow-2xl transition-all duration-500"
                >
                  <div 
                    className="relative aspect-square overflow-hidden bg-[#FAF9F6] cursor-pointer"
                    onClick={() => onNavigate('detail', product.id)}
                  >
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/90 glass text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                        {product.brand}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="mb-4">
                      <h3 className="font-bold text-lg mb-1 leading-tight">{product.name}</h3>
                      <div className="flex items-center gap-4">
                        <span className="text-[#D4AF37] font-bold">
                          ₹{formatPrice(product.price_mrp ?? product.price)}
                        </span>
                        <div className="h-1 w-1 bg-accent/20 rounded-full"></div>
                        <span className="text-[10px] uppercase font-bold text-[#2D2926]/40">
                          {product.size || 'N/A'}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 mb-6">
                      <div className="flex flex-wrap gap-1">
                        {product.ingredients.slice(0, 3).map(ing => (
                          <span key={ing.name} className="text-[10px] bg-[#FAF9F6] text-[#2D2926]/60 px-2 py-0.5 rounded">
                            {ing.name}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-green-600 font-medium">
                        <Check size={14} /> Best for {product.bestFor.split(' & ')[0]}
                      </div>
                    </div>

                    <button 
                      onClick={() => onSelectProduct(product.id)}
                      className={`w-full py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                        isSelected 
                        ? 'bg-[#D4AF37] text-white shadow-lg' 
                        : 'bg-[#FAF9F6] text-[#2D2926] hover:bg-[#2D2926] hover:text-white'
                      }`}
                    >
                      {isSelected ? <><Check size={16} /> Added</> : <><Plus size={16} /> Add to Compare</>}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <Info size={48} className="mx-auto mb-4 text-accent/20" />
              <h3 className="text-xl font-bold mb-2">No products found</h3>
              <p className="text-[#2D2926]/60 max-w-sm mx-auto">Try adjusting your filters or search for something else like "Vitamin C" or "Cleaner".</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
