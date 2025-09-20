import React, { useState, useEffect } from 'react';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock clothing products - will be replaced with API calls to admin panel
  const mockProducts = [
    {
      id: 1,
      name: "Essential Black Tee",
      category: "tshirts",
      price: 45,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop",
      description: "Premium cotton black t-shirt with minimalist design. Perfect for everyday wear.",
      sizes: ["S", "M", "L", "XL", "XXL"],
      inStock: true
    },
    {
      id: 2,
      name: "Classic White Shirt",
      category: "shirts",
      price: 85,
      image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop",
      description: "Crisp white button-down shirt crafted from premium cotton. Timeless elegance.",
      sizes: ["S", "M", "L", "XL"],
      inStock: true
    },
    {
      id: 3,
      name: "Minimalist Black Hoodie",
      category: "hoodies",
      price: 120,
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=600&fit=crop",
      description: "Comfortable black hoodie with clean lines and premium materials.",
      sizes: ["S", "M", "L", "XL", "XXL"],
      inStock: true
    },
    {
      id: 4,
      name: "Tailored Black Pants",
      category: "pants",
      price: 95,
      image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=600&fit=crop",
      description: "Sleek black pants with modern fit. Perfect for both casual and formal occasions.",
      sizes: ["28", "30", "32", "34", "36", "38"],
      inStock: false
    },
    {
      id: 5,
      name: "White Polo Shirt",
      category: "shirts",
      price: 65,
      image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&h=600&fit=crop",
      description: "Classic white polo shirt with subtle branding. Versatile and comfortable.",
      sizes: ["S", "M", "L", "XL"],
      inStock: true
    },
    {
      id: 6,
      name: "Oversized Black Tee",
      category: "tshirts",
      price: 55,
      image: "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=600&h=600&fit=crop",
      description: "Relaxed fit black t-shirt with premium cotton blend. Modern streetwear essential.",
      sizes: ["S", "M", "L", "XL", "XXL"],
      inStock: true
    }
  ];

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'tshirts', name: 'T-Shirts' },
    { id: 'shirts', name: 'Shirts' },
    { id: 'hoodies', name: 'Hoodies' },
    { id: 'pants', name: 'Pants' }
  ];

  useEffect(() => {
    // Simulate API call - replace with actual API call to your backend
    const fetchProducts = async () => {
      setLoading(true);
      try {
        // TODO: Replace with actual API call
        // const response = await fetch('/api/products');
        // const data = await response.json();
        // setProducts(data);
        
        // For now, use mock data
        setTimeout(() => {
          setProducts(mockProducts);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-2 border-primary border-t-transparent mx-auto"></div>
          <p className="mt-4 text-primary font-light">Loading collection...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary">
      {/* Hero Section */}
      <div className="bg-primary text-secondary py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-white text-5xl md:text-7xl font-display font-light mb-6">
              Collection
            </h1>
            <p className="text-xl md:text-2xl font-light max-w-2xl mx-auto opacity-90">
              Minimalist clothing designed for the modern individual. Quality, simplicity, elegance.
            </p>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-secondary border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder="Search collection..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-primary/20 rounded-none bg-secondary text-primary placeholder-primary/50 focus:outline-none focus:border-primary font-light"
              />
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-primary/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-6 py-2 font-light transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-primary text-secondary'
                      : 'bg-secondary text-primary border border-primary/20 hover:bg-primary hover:text-secondary'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-primary/30 mb-4">
              <svg className="h-24 w-24 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m13-8l-4 4m0 0l-4-4m4 4V3" />
              </svg>
            </div>
            <h3 className="text-xl font-light text-primary mb-2">No items found</h3>
            <p className="text-primary/60 font-light">Try adjusting your search or filter criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <div key={product.id} className="group cursor-pointer">
                <div className="relative overflow-hidden bg-secondary border border-primary/10 hover:border-primary/30 transition-all duration-500">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {!product.inStock && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary text-secondary px-3 py-1 text-sm font-light">
                        Out of Stock
                      </span>
                    </div>
                  )}
                  <div className="absolute top-4 right-4">
                    <span className="bg-secondary/90 text-primary px-3 py-1 text-sm font-light border border-primary/20">
                      ${product.price}
                    </span>
                  </div>
                </div>
                
                <div className="pt-6">
                  <h3 className="text-xl font-display font-light text-primary mb-2">{product.name}</h3>
                  <p className="text-primary/70 mb-4 font-light text-sm leading-relaxed">{product.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="text-sm font-light text-primary mb-3 opacity-70">Available Sizes:</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((size, index) => (
                        <span key={index} className="text-xs text-primary/60 border border-primary/20 px-2 py-1 font-light">
                          {size}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <button 
                      className={`flex-1 py-3 px-4 font-light transition-all duration-300 ${
                        product.inStock 
                          ? 'bg-primary text-secondary hover:bg-primary/90' 
                          : 'bg-primary/20 text-primary/40 cursor-not-allowed'
                      }`}
                      disabled={!product.inStock}
                    >
                      {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                    <button className="px-4 py-3 border border-primary/20 text-primary hover:bg-primary hover:text-secondary transition-all duration-300 font-light">
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>


    </div>
  );
};

export default ProductsPage;