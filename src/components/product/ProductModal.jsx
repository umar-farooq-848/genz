import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Modal from '../ui/Modal.jsx'
import Button from '../ui/Button.jsx'
import Badge from '../ui/Badge.jsx'
import { useCart } from '../../contexts/CartContext.jsx'
import toast from 'react-hot-toast'

const ProductModal = ({ product, isOpen, onClose }) => {
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const { addToCart } = useCart()

  if (!product) return null

  const images = product.images || [
    product.image || `https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop`
  ]

  const handleAddToCart = async () => {
    try {
      await addToCart(product, quantity)
      toast.success(`${quantity} ${product.title} added to cart!`)
      onClose()
    } catch (error) {
      toast.error('Failed to add to cart')
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Images */}
        <div className="space-y-4">
          <div className="relative">
            <img
              src={images[selectedImage]}
              alt={product.title}
              className="w-full h-96 object-cover rounded-2xl"
              crossOrigin="anonymous"
            />
            
            {product.isNew && (
              <Badge variant="success" className="absolute top-4 left-4">
                New
              </Badge>
            )}
            
            {product.discount && (
              <Badge variant="danger" className="absolute top-4 right-4">
                -{product.discount}%
              </Badge>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex space-x-2 overflow-x-auto">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-electric-indigo' : 'border-transparent'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                    crossOrigin="anonymous"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-gradient-neon mb-2">
              {product.title}
            </h1>
            <p className="text-gray-500">
              {product.category}
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <i
                    key={i}
                    className={`bi bi-star${i < Math.floor(product.rating || 4) ? '-fill' : ''} text-cyber-yellow`}
                  ></i>
                ))}
              </div>
              <span className="text-sm text-gray-500">
                ({product.reviews || 0} reviews)
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-3xl font-bold text-gradient-neon">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-xl text-gray-500 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>

          <div className="space-y-4">
            <p className="text-gray-600">
              {product.description || 'Experience the perfect blend of style and functionality with this premium product. Crafted with attention to detail and designed for the modern lifestyle.'}
            </p>

            {product.features && (
              <div>
                <h3 className="font-semibold mb-2">Features:</h3>
                <ul className="space-y-1">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-sm text-gray-600">
                      <i className="bi bi-check-circle-fill text-neon-green mr-2"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium">Quantity:</span>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 hover:bg-gray-100 transition-colors"
                >
                  <i className="bi bi-dash"></i>
                </button>
                <span className="px-4 py-1 border-x border-gray-300">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1 hover:bg-gray-100 transition-colors"
                >
                  <i className="bi bi-plus"></i>
                </button>
              </div>
            </div>

            <div className="text-sm text-gray-500">
              <i className="bi bi-box mr-1"></i>
              {product.stock || 10} in stock
            </div>
          </div>

          <div className="flex space-x-4">
            <Button onClick={handleAddToCart} className="flex-1">
              <i className="bi bi-bag-plus mr-2"></i>
              Add to Cart
            </Button>
            <Button variant="ghost">
              <i className="bi bi-heart"></i>
            </Button>
          </div>

          <div className="space-y-2 text-sm text-gray-500">
            <div className="flex items-center">
              <i className="bi bi-truck mr-2"></i>
              Free shipping on orders over $50
            </div>
            <div className="flex items-center">
              <i className="bi bi-arrow-return-left mr-2"></i>
              30-day return policy
            </div>
            <div className="flex items-center">
              <i className="bi bi-shield-check mr-2"></i>
              2-year warranty included
            </div>
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default ProductModal
