import React from 'react';

function Navbar({ onCartClick, searchQuery, setSearchQuery, onLoginClick }) {
  return (
    <nav className="bg-[#f8cb46] shadow-xs sticky top-0 z-50 transition-all">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3">
        
        <div className="flex justify-between items-center gap-2 sm:gap-6 h-12 sm:h-16">
          
          <div className="flex items-center gap-3 sm:gap-6 shrink-0">
            <h1 
              onClick={() => setSearchQuery('')}
              className="font-black text-2xl sm:text-3xl tracking-tight text-gray-900 cursor-pointer select-none"
            >
              Zap<span className="text-green-700">Cart</span>
            </h1>
            
            <div className="flex flex-col cursor-pointer hover:bg-black/5 p-1.5 rounded-lg transition-colors">
              <div className="flex items-center gap-1">
                <span className="text-[11px] sm:text-xs font-extrabold text-gray-900 tracking-wide uppercase">
                  ⚡ 8 MINS
                </span>
              </div>
              <span className="text-[11px] sm:text-xs text-gray-800 font-medium truncate max-w-[130px] sm:max-w-[200px]">
                Home - 123 Main St...
              </span>
            </div>
          </div>

          <div className="hidden md:flex flex-1 max-w-2xl mx-4">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-4 py-2.5 border-none rounded-xl bg-white focus:ring-2 focus:ring-green-600 placeholder-gray-400 text-sm shadow-xs"
                placeholder='Search "milk", "chips", "bread"...'
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs font-bold text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button 
              onClick={onLoginClick}
              className="text-gray-900 text-xs sm:text-sm font-bold hover:bg-gray-900 hover:text-white px-3 sm:px-5 py-1.5 sm:py-2 border-2 border-gray-900 rounded-lg transition-all active:scale-95"
            >
              Login
            </button>
            <button 
              onClick={onCartClick}
              className="md:hidden relative p-2 text-gray-900 hover:bg-black/5 rounded-lg transition-colors"
              aria-label="Open Cart"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>
          </div>
        </div>

        <div className="md:hidden mt-2">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-9 pr-8 py-2 border-none rounded-xl bg-white focus:ring-2 focus:ring-green-600 placeholder-gray-400 text-xs shadow-xs"
              placeholder='Search "milk", "chips", "bread"...'
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs font-bold text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            )}
          </div>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
