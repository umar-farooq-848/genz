import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useCart } from '../../contexts/CartContext.jsx'
import Button from '../ui/Button.jsx'

const CartDrawer = ({ isOpen, onClose }) => {
  const { cart, updateQuantity, removeFromCart } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md card-glass border-l border-white border-opacity-10"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white border-opacity-10">
                <h2 className="text-xl font-semibold text-gradient-neon">
                  Shopping Cart ({cart.items.length})
                </h2>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <i className="bi bi-x-lg text-xl"></i>
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-6">
                {cart.items.length === 0 ? (
                  <div className="text-center py-12">
                    <i className="bi bi-bag text-4xl text-gray-400 mb-4"></i>
                    <p className="text-gray-500 mb-4">Your cart is empty</p>
                    <Button onClick={onClose}>
                      Continue Shopping
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.items.map((item) => (
                      <div key={item.id} className="flex items-center space-x-4 p-4 rounded-2xl bg-white bg-opacity-5">
                        <img
                          src={item.image || `https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&h=80&fit=crop`}
                          alt={item.title}
                          className="w-16 h-16 object-cover rounded-lg"
                          crossOrigin="anonymous"
                        />
                        
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-sm line-clamp-2">
                            {item.title}
                          </h3>
                          <p className="text-sm text-gray-500">
                            ${item.price}
                          </p>
                          
                          <div className="flex items-center space-x-2 mt-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                            >
                              <i className="bi bi-dash text-xs"></i>
                            </button>
                            <span className="text-sm font-medium w-8 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                            >
                              <i className="bi bi-plus text-xs"></i>
                            </button>
                          </div>
                        </div>
                        
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-neon-pink transition-colors"
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {cart.items.length > 0 && (
                <div className="p-6 border-t border-white border-opacity-10">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-semibold">Total:</span>
                    <span className="text-xl font-bold text-gradient-neon">
                      ${cart.subtotal.toFixed(2)}
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    <Link to="/cart" onClick={onClose}>
                      <Button variant="ghost" className="w-full">
                        View Cart
                      </Button>
                    </Link>
                    <Button className="w-full">
                      Checkout
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default CartDrawer
