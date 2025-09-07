import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import ProductCard from '../components/product/ProductCard.jsx'
import ProductModal from '../components/product/ProductModal.jsx'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'

const HomePage = () => {
  const [searchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: '',
    minPrice: '',
    maxPrice: '',
    sort: 'newest'
  })
  const [showFilters, setShowFilters] = useState(false)

  const { ref: heroRef, inView: heroInView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const { ref: productsRef, inView: productsInView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  // Mock products data
  useEffect(() => {
    const mockProducts = [
      {
        id: 1,
        title: 'Wireless Neon Headphones',
        category: 'Electronics',
        price: 199.99,
        originalPrice: 249.99,
        discount: 20,
        rating: 4.8,
        reviews: 124,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
        isNew: true,
        stock: 15,
        features: ['Noise Cancellation', 'RGB Lighting', '30hr Battery', 'Wireless Charging']
      },
      {
        id: 2,
        title: 'Cyber Gaming Mouse',
        category: 'Gaming',
        price: 89.99,
        rating: 4.6,
        reviews: 89,
        image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=300&fit=crop',
        stock: 8,
        features: ['RGB Lighting', 'Programmable Buttons', 'High DPI', 'Ergonomic Design']
      },
      {
        id: 3,
        title: 'Neon LED Keyboard',
        category: 'Gaming',
        price: 149.99,
        originalPrice: 179.99,
        discount: 17,
        rating: 4.7,
        reviews: 156,
        image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=300&fit=crop',
        isNew: true,
        stock: 12,
        features: ['Mechanical Switches', 'RGB Backlighting', 'Programmable Keys', 'USB-C']
      },
      {
        id: 4,
        title: 'Smart Fitness Tracker',
        category: 'Wearables',
        price: 129.99,
        rating: 4.5,
        reviews: 203,
        image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=300&fit=crop',
        stock: 25,
        features: ['Heart Rate Monitor', 'GPS Tracking', '7-day Battery', 'Water Resistant']
      },
      {
        id: 5,
        title: 'Wireless Charging Pad',
        category: 'Accessories',
        price: 39.99,
        rating: 4.3,
        reviews: 67,
        image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop',
        stock: 30,
        features: ['Fast Charging', 'LED Indicator', 'Universal Compatibility', 'Slim Design']
      },
      {
        id: 6,
        title: 'Bluetooth Speaker',
        category: 'Audio',
        price: 79.99,
        originalPrice: 99.99,
        discount: 20,
        rating: 4.4,
        reviews: 91,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop',
        stock: 18,
        features: ['360° Sound', 'Waterproof', '12hr Battery', 'Voice Assistant']
      }
    ]
    setProducts(mockProducts)
    setFilteredProducts(mockProducts)
  }, [])

  // Filter and sort products
  useEffect(() => {
    let filtered = [...products]

    // Search filter
    if (filters.search) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        product.category.toLowerCase().includes(filters.search.toLowerCase())
      )
    }

    // Category filter
    if (filters.category) {
      filtered = filtered.filter(product => product.category === filters.category)
    }

    // Price filters
    if (filters.minPrice) {
      filtered = filtered.filter(product => product.price >= parseFloat(filters.minPrice))
    }
    if (filters.maxPrice) {
      filtered = filtered.filter(product => product.price <= parseFloat(filters.maxPrice))
    }

    // Sort
    switch (filters.sort) {
      case 'price_asc':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price_desc':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0))
        break
      case 'newest':
      default:
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
        break
    }

    setFilteredProducts(filtered)
  }, [products, filters])

  const handleQuickView = (product) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  const categories = [...new Set(products.map(p => p.category))]

  return (
    <div className="min-h-screen pt-16 sm:pt-20">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        initial={{ opacity: 0, y: 20 }}
        animate={heroInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
      >
        <div className="absolute inset-0 bg-neon-gradient opacity-10"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gradient-neon mb-6"
          >
            Shop the Future
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto"
          >
            Discover cutting-edge tech and lifestyle products designed for the next generation
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto"
          >
            <Input
              placeholder="Search products..."
              value={filters.search}
              onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
              className="flex-1"
            />
            <Button>
              <i className="bi bi-search mr-2"></i>
              Search
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              onClick={() => setShowFilters(!showFilters)}
              className="w-full"
            >
              <i className="bi bi-funnel mr-2"></i>
              Filters
            </Button>
          </div>

          {/* Filter Panel */}
          <div className={`lg:w-64 space-y-4 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="card-glass p-4 space-y-4">
              <h3 className="font-semibold text-gradient-neon">Filters</h3>
              
              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <select
                  value={filters.category}
                  onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                  className="input-glass w-full"
                >
                  <option value="">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-sm font-medium mb-2">Min Price</label>
                  <Input
                    type="number"
                    placeholder="$0"
                    value={filters.minPrice}
                    onChange={(e) => setFilters(prev => ({ ...prev, minPrice: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Max Price</label>
                  <Input
                    type="number"
                    placeholder="$999"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: e.target.value }))}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Sort By</label>
                <select
                  value={filters.sort}
                  onChange={(e) => setFilters(prev => ({ ...prev, sort: e.target.value }))}
                  className="input-glass w-full"
                >
                  <option value="newest">Newest</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <motion.div
              ref={productsRef}
              initial={{ opacity: 0, y: 20 }}
              animate={productsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="mb-6 flex items-center justify-between"
            >
              <h2 className="text-2xl font-bold text-gradient-neon">
                Products ({filteredProducts.length})
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={productsInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={productsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ProductCard
                    product={product}
                    onQuickView={handleQuickView}
                  />
                </motion.div>
              ))}
            </motion.div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <i className="bi bi-search text-4xl text-gray-400 mb-4"></i>
                <p className="text-gray-500 mb-4">No products found</p>
                <Button onClick={() => setFilters({ search: '', category: '', minPrice: '', maxPrice: '', sort: 'newest' })}>
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}

export default HomePage
