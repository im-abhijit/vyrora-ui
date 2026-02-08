
import React, { useEffect, useMemo, useState } from 'react';
import { PageType, Product } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import SearchResults from './pages/SearchResults';
import ComparisonPage from './pages/ComparisonPage';
import ProductDetail from './pages/ProductDetail';
import SkinQuiz from './pages/SkinQuiz';
import { fetchProducts } from './services/firebase';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);
  const [viewProductId, setViewProductId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const navigateTo = (page: PageType, productId?: string) => {
    if (productId) setViewProductId(productId);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectedProducts = useMemo(
    () => products.filter(p => selectedProductIds.includes(p.id)),
    [products, selectedProductIds]
  );

  const toggleProductSelection = (id: string) => {
    setSelectedProductIds(prev => {
      if (prev.includes(id)) return prev.filter(i => i !== id);
      if (prev.length >= 3) return prev; // Limit to 3 for comparison
      return [...prev, id];
    });
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    navigateTo('search');
  };

  useEffect(() => {
    let isMounted = true;
    setProductsLoading(true);
    fetchProducts()
      .then(data => {
        if (!isMounted) return;
        setProducts(data);
        setProductsError(null);
      })
      .catch(error => {
        console.error('Failed to load products:', error);
        if (!isMounted) return;
        setProductsError(error instanceof Error ? error.message : String(error));
      })
      .finally(() => {
        if (!isMounted) return;
        setProductsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [reloadKey]);

  const renderPage = () => {
    const needsProducts = currentPage === 'search' || currentPage === 'compare' || currentPage === 'detail';
    if (needsProducts && productsLoading) {
      return (
        <div className="max-w-3xl mx-auto px-6 py-24 text-center">
          <h2 className="text-2xl font-bold serif mb-4">Loading products...</h2>
          <p className="text-[#2D2926]/60">Fetching the latest catalog from the datastore.</p>
        </div>
      );
    }
    if (needsProducts && productsError) {
      return (
        <div className="max-w-3xl mx-auto px-6 py-24 text-center">
          <h2 className="text-2xl font-bold serif mb-4">Products unavailable</h2>
          <p className="text-[#2D2926]/60 mb-6">{productsError}</p>
          <button
            onClick={() => setReloadKey(prev => prev + 1)}
            className="bg-[#2D2926] text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors"
          >
            Retry
          </button>
        </div>
      );
    }

    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigateTo} onSearch={handleSearch} />;
      case 'search':
        return (
          <SearchResults 
            query={searchQuery}
            products={products}
            onNavigate={navigateTo}
            onSelectProduct={toggleProductSelection}
            selectedIds={selectedProductIds}
          />
        );
      case 'compare':
        return (
          <ComparisonPage 
            products={selectedProducts}
            onNavigate={navigateTo}
            onRemoveProduct={(id) => setSelectedProductIds(prev => prev.filter(i => i !== id))}
          />
        );
      case 'detail':
        const prod = products.find(p => p.id === viewProductId);
        return prod ? (
          <ProductDetail 
            product={prod} 
            onNavigate={navigateTo}
            onSelectProduct={toggleProductSelection}
            isSelected={selectedProductIds.includes(prod.id)}
          />
        ) : <HomePage onNavigate={navigateTo} onSearch={handleSearch} />;
      case 'quiz':
        return <SkinQuiz onNavigate={navigateTo} />;
      default:
        return <HomePage onNavigate={navigateTo} onSearch={handleSearch} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        onNavigate={navigateTo} 
        compareCount={selectedProductIds.length} 
      />
      
      <main className="flex-grow pt-20">
        {renderPage()}
      </main>

      {/* Sticky Comparison Bar */}
      {selectedProductIds.length > 0 && currentPage !== 'compare' && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-xl px-4">
          <div className="glass shadow-2xl rounded-full px-6 py-4 flex items-center justify-between border-accent/20">
            <div className="flex -space-x-3 overflow-hidden">
              {selectedProducts.map(p => (
                <img 
                  key={p.id} 
                  src={p.image} 
                  className="w-10 h-10 rounded-full border-2 border-white object-cover" 
                  alt={p.name}
                />
              ))}
            </div>
            <p className="text-sm font-medium mx-4">
              {selectedProductIds.length} Product{selectedProductIds.length > 1 ? 's' : ''} Selected
            </p>
            <button 
              onClick={() => navigateTo('compare')}
              className="bg-[#2D2926] text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-black transition-colors"
            >
              Compare Now
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default App;
