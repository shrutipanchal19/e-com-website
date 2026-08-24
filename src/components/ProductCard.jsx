import React from 'react';

function ProductCard({ product, cartQuantity, onAddToCart, onUpdateQuantity }) {
  return (
    <div className="bg-white rounded-2xl shadow-xs border border-gray-100/80 overflow-hidden relative flex flex-col h-full hover:shadow-md transition-all active:scale-[0.99] group">
      
      {/* Delivery Time Badge */}
      <div className="absolute top-1.5 left-1.5 z-10 bg-white/95 backdrop-blur-xs shadow-2xs rounded-md flex items-center px-1.5 py-0.5 border border-gray-100">
        <svg className="w-2.5 h-2.5 text-gray-800 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span className="text-[9px] sm:text-[10px] font-black text-gray-800 uppercase tracking-tight">{product.time}</span>
      </div>

      {/* Product Image Container */}
      <div className="relative pt-[100%] bg-gray-50/60 flex-shrink-0 p-2">
        <img 
          src={product.image} 
          alt={product.name} 
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = '/images/apples.jpg';
          }}
          className="absolute inset-0 w-full h-full object-contain p-2.5 group-hover:scale-105 transition-transform duration-200"
        />
      </div>

      {/* Product Info & Actions */}
      <div className="p-2.5 sm:p-3 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-xs sm:text-[13px] font-bold text-gray-900 leading-snug line-clamp-2 min-h-[32px] sm:min-h-[36px]">
            {product.name}
          </h3>
          <p className="mt-0.5 text-[11px] text-gray-500 font-medium">{product.weight}</p>
        </div>
        
        <div className="mt-3 pt-2 border-t border-gray-50 flex items-center justify-between gap-1">
          <div className="flex flex-col">
            <span className="text-xs sm:text-sm font-extrabold text-gray-900">₹{product.price.toFixed(2)}</span>
          </div>

          <div className="h-7 sm:h-8">
            {cartQuantity === 0 ? (
              <button 
                onClick={() => onAddToCart(product)}
                className="h-full w-[60px] sm:w-[72px] bg-green-50 text-green-700 border border-green-600 font-extrabold text-[11px] sm:text-xs rounded-lg hover:bg-green-600 hover:text-white transition-all active:scale-95 shadow-2xs"
              >
                ADD
              </button>
            ) : (
              <div className="h-full w-[64px] sm:w-[72px] bg-green-700 text-white font-extrabold text-xs rounded-lg flex items-center justify-between px-1.5 shadow-2xs">
                <button 
                  onClick={() => onUpdateQuantity(product.id, cartQuantity - 1)}
                  className="w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center hover:bg-green-800 rounded transition-colors"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="text-[11px] sm:text-xs">{cartQuantity}</span>
                <button 
                  onClick={() => onUpdateQuantity(product.id, cartQuantity + 1)}
                  className="w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center hover:bg-green-800 rounded transition-colors"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

    </div>
  );
}

export default ProductCard;
