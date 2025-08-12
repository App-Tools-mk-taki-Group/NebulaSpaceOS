import { useState } from "react";
import { ShoppingBag, Download, Check, Star } from "lucide-react";

interface ShopItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  price: number;
  installed: boolean;
  rating: number;
}

const shopItems: ShopItem[] = [
  {
    id: 'theme-galaxy',
    name: 'Galaxy Theme Pack',
    description: 'Additional cosmic themes with galaxies and nebulae',
    icon: '🌌',
    category: 'Themes',
    price: 0,
    installed: false,
    rating: 4.8
  },
  {
    id: 'game-arcade',
    name: 'Arcade Game Pack',
    description: 'Classic arcade games including Pac-Man and Space Invaders',
    icon: '🕹️',
    category: 'Games',
    price: 0,
    installed: false,
    rating: 4.9
  },
  {
    id: 'productivity-suite',
    name: 'Productivity Suite',
    description: 'Advanced office tools with spreadsheets and presentations',
    icon: '📊',
    category: 'Productivity',
    price: 0,
    installed: false,
    rating: 4.7
  },
  {
    id: 'effects-pack',
    name: 'Visual Effects Pack',
    description: 'Enhanced animations and visual effects for the desktop',
    icon: '✨',
    category: 'Effects',
    price: 0,
    installed: false,
    rating: 4.6
  },
  {
    id: 'sound-pack',
    name: 'Sound Theme Pack',
    description: 'Space-themed sound effects and ambient music',
    icon: '🎵',
    category: 'Audio',
    price: 0,
    installed: false,
    rating: 4.5
  },
  {
    id: 'widgets-pack',
    name: 'Widget Collection',
    description: 'Weather, clock, and system monitoring widgets',
    icon: '📱',
    category: 'Widgets',
    price: 0,
    installed: false,
    rating: 4.4
  }
];

export default function Shop() {
  const [items, setItems] = useState(shopItems);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Themes', 'Games', 'Productivity', 'Effects', 'Audio', 'Widgets'];

  const installItem = (itemId: string) => {
    setItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, installed: true } : item
    ));
  };

  const filteredItems = selectedCategory === 'All' 
    ? items 
    : items.filter(item => item.category === selectedCategory);

  return (
    <div className="shop-app text-white p-4">
      <div className="mb-6 text-center">
        <ShoppingBag className="w-8 h-8 mx-auto mb-2 text-purple-400" />
        <h2 className="text-2xl font-bold mb-2">Nebula Shop</h2>
        <p className="opacity-75">All items are completely free!</p>
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                selectedCategory === category
                  ? 'bg-purple-600 text-white'
                  : 'bg-cosmic-700 hover:bg-cosmic-600 text-cosmic-100'
              }`}
              data-testid={`category-${category.toLowerCase()}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="shop-item bg-cosmic-800 bg-opacity-50 rounded-lg p-4 border border-cosmic-600 hover:border-cosmic-500 transition-colors"
          >
            <div className="flex items-start mb-3">
              <div className="text-3xl mr-3 flex-shrink-0">
                {item.icon}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-white truncate">{item.name}</h3>
                <p className="text-sm text-cosmic-100 mb-2">{item.description}</p>
                <div className="flex items-center space-x-2 mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < Math.floor(item.rating) ? 'text-yellow-400 fill-current' : 'text-gray-400'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-cosmic-100">{item.rating}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-cosmic-600 px-2 py-1 rounded text-white">
                    {item.category}
                  </span>
                  <span className="text-sm font-bold text-green-400">
                    FREE
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => installItem(item.id)}
              disabled={item.installed}
              className={`w-full py-2 rounded transition-colors font-medium ${
                item.installed
                  ? 'bg-gray-600 text-gray-300 cursor-not-allowed'
                  : 'bg-green-600 hover:bg-green-500 text-white'
              }`}
              data-testid={`install-${item.id}`}
            >
              {item.installed ? (
                <span className="flex items-center justify-center">
                  <Check className="w-4 h-4 mr-2" />
                  Installed
                </span>
              ) : (
                <span className="flex items-center justify-center">
                  <Download className="w-4 h-4 mr-2" />
                  Install Free
                </span>
              )}
            </button>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-8">
          <div className="text-4xl mb-2">🔍</div>
          <p className="text-cosmic-100">No items found in this category.</p>
        </div>
      )}
    </div>
  );
}
