import React from 'react';
import ProductCard from './ProductCard';

function ProductList({ products, activeCategory, searchQuery, cartItems, onAddToCart, onUpdateQuantity }) {
  
  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase().trim());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex-1 p-2 sm:p-4 lg:p-6 bg-gray-50/50 min-h-screen pb-24 sm:pb-12">
      <div className="flex items-center justify-between mb-3 sm:mb-5 px-1">
        <h2 className="text-base sm:text-xl font-extrabold text-gray-900 tracking-tight">
          {searchQuery ? `Search results for "${searchQuery}"` : (activeCategory === 'All' ? 'Buy Fresh Products' : activeCategory)}
        </h2>
        <span className="text-xs sm:text-sm text-gray-500 font-semibold bg-gray-200/60 px-2.5 py-0.5 rounded-full">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
        </span>
      </div>
      
      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-gray-400 bg-white rounded-2xl p-6 border border-gray-100 shadow-2xs">
          <span className="text-4xl mb-3">🔍</span>
          <p className="text-sm sm:text-base font-bold text-gray-700">No products found</p>
          <p className="text-xs text-gray-400 mt-1">Try searching for something else or clearing the filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5 sm:gap-4 lg:gap-5">
          {filteredProducts.map(product => {
            const cartItem = cartItems.find(item => item.id === product.id);
            const cartQuantity = cartItem ? cartItem.quantity : 0;
            
            return (
              <ProductCard 
                key={product.id} 
                product={product} 
                cartQuantity={cartQuantity}
                onAddToCart={onAddToCart}
                onUpdateQuantity={onUpdateQuantity}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ProductList;
