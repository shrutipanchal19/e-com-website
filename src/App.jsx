import React, { useState } from 'react';
import Navbar from './components/Navbar';
import CategoryGrid from './components/CategoryGrid';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import FloatingCartBar from './components/FloatingCartBar';
import { groceries, categories } from './data/groceries';
import './index.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [mobileNumber, setMobileNumber] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleAddToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      handleRemoveFromCart(productId);
      return;
    }
    setCartItems(prevItems => 
      prevItems.map(item => 
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col overflow-x-hidden">
      <Navbar 
        onCartClick={() => setIsCartOpen(true)} 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onLoginClick={() => setIsLoginOpen(true)}
      />
      
      <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col relative px-2 sm:px-4 py-4 sm:py-6">
        <CategoryGrid 
          categories={categories} 
          activeCategory={activeCategory} 
          setActiveCategory={(cat) => {
            setActiveCategory(cat);
            setSearchQuery('');
          }} 
        />
        
        <ProductList 
          products={groceries} 
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          cartItems={cartItems}
          onAddToCart={handleAddToCart} 
          onUpdateQuantity={handleUpdateQuantity}
        />
      </div>

      <FloatingCartBar 
        cartItems={cartItems} 
        onCartClick={() => setIsCartOpen(true)} 
      />

      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveFromCart={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
      />

      {isLoginOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setIsLoginOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 font-bold text-lg"
            >
              ✕
            </button>
            <div className="text-center mb-6">
              <h2 className="font-black text-2xl text-gray-900 tracking-tight">Zap<span className="text-green-700">Cart</span></h2>
              <p className="text-xs text-gray-500 mt-1">India's Last Minute App</p>
            </div>
            
            {isLoggedIn ? (
              <div className="text-center py-4">
                <span className="text-4xl">🎉</span>
                <p className="font-bold text-gray-900 text-lg mt-2">Welcome Back!</p>
                <p className="text-xs text-gray-500 mt-1">Logged in as {mobileNumber || 'User'}</p>
                <button 
                  onClick={() => { setIsLoggedIn(false); setIsLoginOpen(false); }}
                  className="mt-6 w-full bg-red-50 text-red-600 font-extrabold py-3 rounded-xl hover:bg-red-100 transition-colors text-sm"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); if (mobileNumber.length >= 10) setIsLoggedIn(true); }}>
                <label className="block text-xs font-bold text-gray-700 mb-1">Enter Phone Number</label>
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-green-600 mb-4">
                  <span className="bg-gray-50 px-3 py-3 text-xs font-bold text-gray-500 border-r border-gray-200">+91</span>
                  <input 
                    type="tel" 
                    maxLength={10}
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="9876543210"
                    className="w-full px-3 py-3 text-sm focus:outline-none font-semibold text-gray-900"
                    required
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-green-700 text-white font-extrabold py-3 rounded-xl hover:bg-green-800 transition-all text-sm shadow-md active:scale-95"
                >
                  Continue
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
