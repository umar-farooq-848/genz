import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-soft-black text-white-smoke py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-neon-gradient flex items-center justify-center">
                <i className="bi bi-lightning-fill text-white text-lg"></i>
              </div>
              <span className="text-xl font-bold text-gradient-neon">NeonShop</span>
            </div>
            <p className="text-gray-300 mb-4">
              The ultimate Gen-Z e-commerce experience with cutting-edge design and lightning-fast performance.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-neon-green transition-colors">
                <i className="bi bi-twitter text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-neon-green transition-colors">
                <i className="bi bi-instagram text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-electric-indigo transition-colors">
                <i className="bi bi-facebook text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-neon-pink transition-colors">
                <i className="bi bi-tiktok text-xl"></i>
              </a>
            </div>
          </div>

          {/* Customer Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gradient-neon">Customer</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/account" className="text-gray-300 hover:text-neon-green transition-colors">
                  My Account
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-gray-300 hover:text-neon-green transition-colors">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-neon-green transition-colors">
                  Order Tracking
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-neon-green transition-colors">
                  Help & Support
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-neon-green transition-colors">
                  Returns & Exchanges
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gradient-neon">Stay Connected</h3>
            <p className="text-gray-300 mb-4">
              Get the latest drops and exclusive deals straight to your inbox.
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="input-glass w-full"
              />
              <button
                type="submit"
                className="btn-primary w-full"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 NeonShop. All rights reserved.
          </p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-neon-green transition-colors text-sm">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-neon-green transition-colors text-sm">
              Terms of Service
            </a>
            <p className="text-gray-500 text-xs">
              Powered by <span className="text-gradient-neon font-semibold">Websparks AI</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
