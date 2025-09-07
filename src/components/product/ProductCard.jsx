import React from 'react'
import { motion } from 'framer-motion'
import { useCart } from '../../contexts/CartContext.jsx'
import Button from '../ui/Button.jsx'
import Badge from '../ui/Badge.jsx'
import Card from '../ui/Card.jsx'
import toast from 'react-hot-toast'

const ProductCard = ({ product, onQuickView }) => {
  const { addToCart } = useCart()

  const handleAddToCart = async (e) => {
    e.stopPropagation()
    try {
      await addToCart(product)
      toast.success(`${product.title} added to cart!`)
    } catch (error) {
      toast.error('Failed to add to cart')
    }
  }

  const handleQuickView = (e) => {
    e.stopPropagation()
    onQuickView(product)
  }

  return (
    <Card className="group cursor-pointer overflow-hidden">
      <div className="relative">
        <img
          src={product.image || `https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop`}
          alt={product.title}
          className="w-full h-48 object-cover rounded-2xl mb-4 group-hover:scale-105 transition-transform duration-300"
          crossOrigin="anonymous"
        />
        
        {product.isNew && (
          <Badge variant="success" className="absolute top-2 left-2">
            New
          </Badge>
        )}
        
        {product.discount && (
          <Badge variant="danger" className="absolute top-2 right-2">
            -{product.discount}%
          </Badge>
        )}

        {/* Quick View Button */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
          onClick={handleQuickView}
        >
          <Button variant="ghost" size="sm">
            <i className="bi bi-eye mr-2"></i>
            Quick View
          </Button>
        </motion.button>
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-electric-indigo transition-colors">
            {product.title}
          </h3>
          <p className="text-sm text-gray-500 line-clamp-1">
            {product.category}
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <i
                key={i}
                className={`bi bi-star${i < Math.floor(product.rating || 4) ? '-fill' : ''} text-cyber-yellow text-sm`}
              ></i>
            ))}
          </div>
          <span className="text-sm text-gray-500">
            ({product.reviews || 0})
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-gradient-neon">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
          
          <Button
            size="sm"
            onClick={handleAddToCart}
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <i className="bi bi-plus text-lg"></i>
          </Button>
        </div>
      </div>
    </Card>
  )
}

export default ProductCard
