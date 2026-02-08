
import React from 'react';
import { Product, PageType } from '../types';
import { ShieldCheck, Info, ArrowLeft, Plus, Check, Star } from 'lucide-react';

interface Props {
  product: Product;
  onNavigate: (page: PageType, id?: string) => void;
  onSelectProduct: (id: string) => void;
  isSelected: boolean;
}

const ProductDetail: React.FC<Props> = ({ product, onNavigate, onSelectProduct, isSelected }) => {
  const formatPrice = (value: string | number | null | undefined) => {
    const num = Number(value);
    if (Number.isFinite(num)) return num.toFixed(2);
    if (value) return String(value);
    return '0.00';
  };

  const hasRating = typeof product.rating === 'number' && Number.isFinite(product.rating);
  const reviewCount = typeof product.review_count === 'number' && Number.isFinite(product.review_count)
    ? product.review_count
    : null;
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-in fade-in duration-500">
      <button 
        onClick={() => onNavigate('search')}
        className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-10 hover:text-[#D4AF37] transition-colors"
      >
        <ArrowLeft size={16} /> Back to Search
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-24">
        {/* Gallery */}
        <div className="space-y-6">
          <div className="bg-white rounded-[3rem] overflow-hidden aspect-square border border-accent/10 p-12">
            <img src={product.image} className="w-full h-full object-contain" alt={product.name} />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="aspect-square bg-white border border-accent/5 rounded-2xl p-2 cursor-pointer hover:border-accent/30 transition-colors">
                <img src={product.image} className="w-full h-full object-contain opacity-50 hover:opacity-100" alt="thumb" />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="mb-10">
            <span className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] text-sm mb-4 block">{product.brand}</span>
            <h1 className="text-4xl md:text-5xl font-bold serif mb-6">{product.name}</h1>
            <div className="flex items-center gap-6 mb-8">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={i < Math.round(product.rating ?? 0) ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-[#D4AF37]'}
                  />
                ))}
                <span className="ml-2 font-bold text-sm">
                  {hasRating ? product.rating?.toFixed(1) : 'No rating'}
                  {reviewCount ? ` (${reviewCount} reviews)` : ''}
                </span>
              </div>
              <div className="w-px h-4 bg-accent/20"></div>
              <span className="text-sm font-medium bg-green-50 text-green-700 px-3 py-1 rounded-full flex items-center gap-1.5">
                <ShieldCheck size={14} /> Dermatologically Tested
              </span>
            </div>
            <div className="flex items-baseline gap-4 mb-8">
              <span className="text-3xl font-bold">₹{formatPrice(product.price_mrp ?? product.price)}</span>
              <span className="text-[#2D2926]/40 text-sm">
                {product.size || 'N/A'}{product.size ? ' — Approx. 2 months supply' : ''}
              </span>
            </div>
            <p className="text-lg text-[#2D2926]/60 leading-relaxed mb-10">
              {product.description}
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => onSelectProduct(product.id)}
                className={`flex-grow py-5 rounded-2xl font-bold uppercase tracking-widest text-sm transition-all flex items-center justify-center gap-2 ${
                  isSelected 
                  ? 'bg-green-600 text-white shadow-xl' 
                  : 'bg-[#2D2926] text-white hover:bg-black shadow-lg hover:shadow-xl'
                }`}
              >
                {isSelected ? <><Check size={18} /> Added to Compare</> : <><Plus size={18} /> Add to Compare</>}
              </button>
              {product.url ? (
                <a
                  href={product.url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-8 bg-white border border-accent/20 rounded-2xl hover:border-accent transition-all flex items-center justify-center"
                  aria-label="View product on brand website"
                >
                  <Info size={24} />
                </a>
              ) : (
                <button className="px-8 bg-white border border-accent/20 rounded-2xl hover:border-accent transition-all">
                  <Info size={24} />
                </button>
              )}
            </div>
          </div>

          <div className="mt-auto grid grid-cols-3 gap-6 pt-10 border-t border-accent/10">
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-widest text-[#2D2926]/40 mb-2">Best For</span>
              <p className="font-bold text-sm">{product.bestFor}</p>
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-widest text-[#2D2926]/40 mb-2">Category</span>
              <p className="font-bold text-sm">{product.category || 'N/A'}</p>
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-widest text-[#2D2926]/40 mb-2">Variant</span>
              <p className="font-bold text-sm">{product.variant || 'N/A'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Ingredient Spotlight */}
      <section className="py-24 border-t border-accent/10">
        <h2 className="text-3xl font-bold serif mb-12">Ingredient Spotlight</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {product.ingredients.slice(0, 3).map(ing => (
            <div key={ing.name} className="bg-white rounded-[2rem] p-10 border border-accent/10 hover:border-accent transition-colors shadow-sm">
              <div className="w-12 h-12 bg-[#FAF9F6] rounded-2xl flex items-center justify-center mb-6 text-[#D4AF37]">
                <ShieldCheck size={24} />
              </div>
              <div className="mb-4">
                <h4 className="text-xl font-bold mb-1">{ing.name} {ing.percentage && <span className="text-[#D4AF37]">{ing.percentage}</span>}</h4>
                <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 bg-green-50 text-green-600 rounded-full">{ing.purpose}</span>
              </div>
              <p className="text-sm text-[#2D2926]/60 leading-relaxed">
                {ing.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Full Ingredient List */}
      <section className="py-24 border-t border-accent/10">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold serif mb-8">Full Ingredient Profile</h2>
          <div className="space-y-4">
            {product.ingredients.map(ing => (
              <div key={ing.name} className="flex items-center justify-between p-4 bg-white rounded-2xl border border-accent/5 group hover:border-accent/20 transition-all">
                <div className="flex items-center gap-4">
                  <div className={`w-2 h-2 rounded-full ${ing.safety === 'Safe' ? 'bg-green-400' : 'bg-yellow-400'}`}></div>
                  <span className="font-bold text-sm">{ing.name}</span>
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-xs text-[#2D2926]/40 italic">{ing.category}</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#2D2926]/40 bg-[#FAF9F6] px-3 py-1 rounded-full">{ing.safety}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-xs text-[#2D2926]/40 leading-relaxed italic">
            Note: Percentages are shown only if disclosed by the manufacturer. Safety ratings are based on EWG and clinical dermatology databases.
          </p>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
