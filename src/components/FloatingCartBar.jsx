import React from 'react';

function FloatingCartBar({ cartItems, onCartClick }) {
  if (cartItems.length === 0) return null;

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="fixed bottom-2 sm:bottom-4 left-0 right-0 px-3 sm:px-6 z-40 pointer-events-none flex justify-center">
      <div 
        onClick={onCartClick}
        className="bg-green-700 pointer-events-auto shadow-xl rounded-xl sm:rounded-2xl px-4 py-3 flex items-center justify-between w-full max-w-5xl cursor-pointer hover:bg-green-800 transition-all active:scale-[0.99] border border-green-600/50"
      >
        <div className="flex items-center space-x-3 text-white">
          <div className="w-8 h-8 rounded-lg bg-green-800 flex items-center justify-center font-bold text-sm">
            🛒
          </div>
          <div className="flex flex-col">
            <span className="text-xs sm:text-sm font-black tracking-tight">{totalItems} {totalItems === 1 ? 'Item' : 'Items'}</span>
            <span className="text-[11px] sm:text-xs font-semibold text-green-100">₹{totalPrice.toFixed(2)}</span>
          </div>
        </div>
        
        <div className="flex items-center text-white font-extrabold text-xs sm:text-sm tracking-wide uppercase">
          <span>View Cart</span>
          <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default FloatingCartBar;
