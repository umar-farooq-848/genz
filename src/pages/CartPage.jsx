import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useCart } from '../contexts/CartContext.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart()

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen pt-16 sm:pt-20 flex items-center justify-center">
        <div className="text-center">
          <i className="bi bi-bag text-6xl text-gray-400 mb-6"></i>
          <h1 className="text-3xl font-bold text-gradient-neon mb-4">Your cart is empty</h1>
          <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
          <Link to="/">
            <Button>
              <i className="bi bi-arrow-left mr-2"></i>
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-16 sm:pt-20 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition<think>
I need to continue from where I left off in the CartPage.jsx file. I was in the middle of the motion.div with initial, animate, and transition properties. I need to complete this file and then continue with the remaining files for the e-commerce platform.
</think>

={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gradient-neon">Shopping Cart</h1>
            <Button variant="ghost" onClick={clearCart}>
              <i className="bi bi-trash mr-2"></i>
              Clear Cart
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="p-6">
                    <div className="flex items-center space-x-6">
                      <img
                        src={item.image || `https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=120&h=120&fit=crop`}
                        alt={item.title}
                        className="w-24 h-24 object-cover rounded-xl"
                        crossOrigin="anonymous"
                      />
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold line-clamp-2 mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-500 mb-2">
                          {item.category}
                        </p>
                        <div className="flex items-center space-x-4">
                          <span className="text-xl font-bold text-gradient-neon">
                            ${item.price}
                          </span>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                            >
                              <i className="bi bi-dash"></i>
                            </button>
                            <span className="w-12 text-center font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                            >
                              <i className="bi bi-plus"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-lg font-bold mb-2">
                          ${(item.price * item.quantity).toFixed(2)}
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-neon-pink transition-colors"
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="p-6 sticky top-24">
                <h2 className="text-xl font-semibold text-gradient-neon mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span>Subtotal ({cart.items.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                    <span>${cart.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="text-neon-green">Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>${(cart.subtotal * 0.08).toFixed(2)}</span>
                  </div>
                  <div className="border-t border-white border-opacity-10 pt-4">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-gradient-neon">
                        ${(cart.subtotal * 1.08).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button className="w-full">
                    <i className="bi bi-credit-card mr-2"></i>
                    Proceed to Checkout
                  </Button>
                  <Link to="/">
                    <Button variant="ghost" className="w-full">
                      <i className="bi bi-arrow-left mr-2"></i>
                      Continue Shopping
                    </Button>
                  </Link>
                </div>

                <div className="mt-6 space-y-2 text-sm text-gray-500">
                  <div className="flex items-center">
                    <i className="bi bi-shield-check mr-2 text-neon-green"></i>
                    Secure checkout
                  </div>
                  <div className="flex items-center">
                    <i className="bi bi-truck mr-2 text-neon-green"></i>
                    Free shipping on orders over $50
                  </div>
                  <div className="flex items-center">
                    <i className="bi bi-arrow-return-left mr-2 text-neon-green"></i>
                    30-day return policy
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default CartPage
