import React, { useState, useEffect } from 'react';

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'tshirts',
    price: '',
    originalPrice: '',
    discount: 0,
    image: '',
    description: '',
    sizes: [],
    inStock: true
  });

  const categories = [
    { id: 'tshirts', name: 'T-Shirts' },
    { id: 'shirts', name: 'Shirts' },
    { id: 'hoodies', name: 'Hoodies' },
    { id: 'pants', name: 'Pants' },
    { id: 'accessories', name: 'Accessories' }
  ];

  const availableSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const pantSizes = ['28', '30', '32', '34', '36', '38', '40'];

  // Fetch products from API
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/products');
      const data = await response.json();
      if (data.success) {
        // Transform API data to match frontend format
        const transformedProducts = data.products.map(product => ({
          id: product._id,
          name: product.name,
          category: product.category.toLowerCase().replace('-', ''),
          price: product.price.final,
          originalPrice: product.price.original,
          discount: product.price.discountPercentage,
          image: product.images?.[0]?.url || '',
          description: product.description,
          sizes: product.sizes?.map(s => s.size) || [],
          inStock: product.isActive
        }));
        setProducts(transformedProducts);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSizeToggle = (size) => {
    setFormData(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size]
    }));
  };

  const calculateDiscountedPrice = (originalPrice, discount) => {
    return originalPrice - (originalPrice * discount / 100);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const finalPrice = formData.originalPrice && formData.discount > 0 
        ? calculateDiscountedPrice(parseFloat(formData.originalPrice), parseFloat(formData.discount))
        : parseFloat(formData.price || formData.originalPrice);

      // Transform frontend data to API format
      const apiData = {
        name: formData.name,
        description: formData.description,
        category: formData.category,
        price: {
          original: parseFloat(formData.originalPrice || formData.price),
          final: finalPrice,
          discountPercentage: parseFloat(formData.discount || 0)
        },
        images: formData.image ? [{ url: formData.image, alt: formData.name }] : [],
        sizes: formData.sizes.map(size => ({ size, stock: 10 })), // Default stock
        isActive: formData.inStock,
        isFeatured: false
      };

      if (editingProduct) {
        const response = await fetch(`http://localhost:3001/api/products/${editingProduct.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(apiData)
        });
        
        if (response.ok) {
          fetchProducts(); // Refresh the list
        }
      } else {
        const response = await fetch('http://localhost:3001/api/products', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(apiData)
        });
        
        if (response.ok) {
          fetchProducts(); // Refresh the list
        }
      }
      
      // Reset form
      setFormData({
        name: '',
        category: 'tshirts',
        price: '',
        originalPrice: '',
        discount: 0,
        image: '',
        description: '',
        sizes: [],
        inStock: true
      });
      setShowAddForm(false);
      setEditingProduct(null);
    } catch (error) {
      console.error('Error saving product:', error);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price.toString(),
      originalPrice: product.originalPrice.toString(),
      discount: product.discount,
      image: product.image,
      description: product.description,
      sizes: product.sizes,
      inStock: product.inStock
    });
    setShowAddForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        const response = await fetch(`http://localhost:3001/api/products/${id}`, {
          method: 'DELETE'
        });
        
        if (response.ok) {
          fetchProducts(); // Refresh the list
        }
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  const currentSizes = formData.category === 'pants' ? pantSizes : availableSizes;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-display font-light text-primary">Product Management</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-primary text-secondary px-6 py-2 font-light hover:bg-primary/90 transition-colors duration-300"
        >
          {showAddForm ? 'Cancel' : 'Add New Product'}
        </button>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div className="bg-secondary border border-primary/10 p-6">
          <h3 className="text-xl font-display font-light text-primary mb-6">
            {editingProduct ? 'Edit Product' : 'Add New Product'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-light text-primary mb-2">Product Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-primary/20 bg-secondary text-primary placeholder-primary/50 focus:outline-none focus:border-primary font-light"
                  placeholder="Enter product name"
                />
              </div>

              <div>
                <label className="block text-sm font-light text-primary mb-2">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-primary/20 bg-secondary text-primary focus:outline-none focus:border-primary font-light"
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-light text-primary mb-2">Original Price ($)</label>
                <input
                  type="number"
                  name="originalPrice"
                  value={formData.originalPrice}
                  onChange={handleInputChange}
                  required
                  step="0.01"
                  className="w-full px-3 py-2 border border-primary/20 bg-secondary text-primary placeholder-primary/50 focus:outline-none focus:border-primary font-light"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-light text-primary mb-2">Discount (%)</label>
                <input
                  type="number"
                  name="discount"
                  value={formData.discount}
                  onChange={handleInputChange}
                  min="0"
                  max="100"
                  className="w-full px-3 py-2 border border-primary/20 bg-secondary text-primary placeholder-primary/50 focus:outline-none focus:border-primary font-light"
                  placeholder="0"
                />
                {formData.originalPrice && formData.discount > 0 && (
                  <p className="text-sm text-primary/60 mt-1">
                    Final Price: ${calculateDiscountedPrice(parseFloat(formData.originalPrice), parseFloat(formData.discount)).toFixed(2)}
                  </p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-light text-primary mb-2">Image URL</label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-primary/20 bg-secondary text-primary placeholder-primary/50 focus:outline-none focus:border-primary font-light"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-light text-primary mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows="3"
                  className="w-full px-3 py-2 border border-primary/20 bg-secondary text-primary placeholder-primary/50 focus:outline-none focus:border-primary font-light"
                  placeholder="Enter product description"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-light text-primary mb-2">Available Sizes</label>
                <div className="flex flex-wrap gap-2">
                  {currentSizes.map(size => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => handleSizeToggle(size)}
                      className={`px-3 py-1 text-sm font-light transition-colors duration-300 ${
                        formData.sizes.includes(size)
                          ? 'bg-primary text-secondary'
                          : 'bg-secondary text-primary border border-primary/20 hover:bg-primary hover:text-secondary'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    name="inStock"
                    checked={formData.inStock}
                    onChange={handleInputChange}
                    className="text-primary"
                  />
                  <span className="text-sm font-light text-primary">In Stock</span>
                </label>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="bg-primary text-secondary px-6 py-2 font-light hover:bg-primary/90 transition-colors duration-300"
              >
                {editingProduct ? 'Update Product' : 'Add Product'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  setEditingProduct(null);
                  setFormData({
                    name: '',
                    category: 'tshirts',
                    price: '',
                    originalPrice: '',
                    discount: 0,
                    image: '',
                    description: '',
                    sizes: [],
                    inStock: true
                  });
                }}
                className="border border-primary/20 text-primary px-6 py-2 font-light hover:bg-primary hover:text-secondary transition-colors duration-300"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Products List */}
      <div className="space-y-4">
        <h3 className="text-xl font-display font-light text-primary">Current Products ({products.length})</h3>
        {products.length === 0 ? (
          <p className="text-primary/60 font-light">No products added yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(product => (
              <div key={product.id} className="border border-primary/10 bg-secondary">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-display font-light text-primary">{product.name}</h4>
                    <span className={`text-xs px-2 py-1 ${product.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                  <p className="text-primary/60 text-sm font-light mb-2">{product.description}</p>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-primary font-light">${product.price}</span>
                    {product.discount > 0 && (
                      <>
                        <span className="text-primary/50 line-through text-sm">${product.originalPrice}</span>
                        <span className="bg-red-100 text-red-800 text-xs px-2 py-1">{product.discount}% OFF</span>
                      </>
                    )}
                  </div>
                  <p className="text-primary/60 text-sm font-light mb-4">
                    Sizes: {product.sizes.join(', ')}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(product)}
                      className="flex-1 bg-primary text-secondary py-2 px-3 text-sm font-light hover:bg-primary/90 transition-colors duration-300"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="flex-1 border border-red-300 text-red-600 py-2 px-3 text-sm font-light hover:bg-red-50 transition-colors duration-300"
                    >
                      Delete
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

export default ProductManagement;