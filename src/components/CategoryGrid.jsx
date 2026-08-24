import React from 'react';

const CategoryGrid = ({ categories, activeCategory, setActiveCategory }) => {
  return (
    <div className="w-full bg-white mb-4 sm:mb-6 p-3 sm:p-5 rounded-2xl shadow-xs border border-gray-100">
      <div className="flex items-center justify-between mb-3 sm:mb-4 px-1">
        <h2 className="text-base sm:text-xl font-bold text-gray-900 tracking-tight">
          Explore Categories
        </h2>
        {activeCategory !== 'All' && (
          <button 
            onClick={() => setActiveCategory('All')}
            className="text-xs font-semibold text-green-600 hover:text-green-700 bg-green-50 px-2.5 py-1 rounded-full transition-colors"
          >
            Show All
          </button>
        )}
      </div>

      <div className="grid grid-cols-4 gap-y-4 gap-x-2 sm:flex sm:overflow-x-auto hide-scrollbar sm:space-x-4 sm:pb-2 pt-1 px-1">
        
        <div 
          onClick={() => setActiveCategory('All')}
          className={`flex flex-col items-center cursor-pointer group transition-transform active:scale-95 sm:shrink-0 sm:min-w-[80px] p-0.5
            ${activeCategory === 'All' ? 'opacity-100' : 'opacity-85 hover:opacity-100'}`}
        >
          <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center mb-1.5 transition-all shadow-xs p-2 box-border
            ${activeCategory === 'All' ? 'bg-green-100 border-2 border-green-600' : 'bg-[#edf7f7] hover:bg-[#e2f2f2] border border-teal-100/60'}
          `}>
            <span className="text-2xl sm:text-3xl">🛒</span>
          </div>
          <span className={`text-[11px] sm:text-xs font-semibold text-center leading-tight line-clamp-2 px-0.5
            ${activeCategory === 'All' ? 'text-green-700 font-bold' : 'text-gray-700'}
          `}>
            All Items
          </span>
        </div>

        {categories.map((category) => (
          <div 
            key={category.id} 
            onClick={() => setActiveCategory(category.id)}
            className={`flex flex-col items-center cursor-pointer group transition-transform active:scale-95 sm:shrink-0 sm:min-w-[80px] p-0.5
              ${activeCategory === category.id ? 'opacity-100' : 'opacity-85 hover:opacity-100'}`}
          >
            <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden mb-1.5 transition-all shadow-xs p-2.5 flex items-center justify-center box-border
              ${activeCategory === category.id 
                ? 'bg-green-100 border-2 border-green-600' 
                : 'bg-[#edf7f7] group-hover:bg-[#e2f2f2] border border-teal-100/60'
              }
            `}>
              <img 
                src={category.image} 
                alt={category.name} 
                className="w-full h-full object-contain filter drop-shadow-xs"
              />
            </div>
            <span className={`text-[11px] sm:text-xs font-semibold text-center leading-tight line-clamp-2 px-0.5
              ${activeCategory === category.id ? 'text-green-700 font-bold' : 'text-gray-700'}
            `}>
              {category.name}
            </span>
          </div>
        ))}
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
};

export default CategoryGrid;
