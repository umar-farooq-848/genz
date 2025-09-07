import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext.jsx'
import { CartProvider } from './contexts/CartContext.jsx'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import Toast from './components/ui/Toast.jsx'
import HomePage from './pages/HomePage.jsx'
import CartPage from './pages/CartPage.jsx'
import LoginPage from './pages/auth/LoginPage.jsx'
import SignupPage from './pages/auth/SignupPage.jsx'
import AccountPage from './pages/AccountPage.jsx'

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen bg-gradient-to-br from-white via-white-smoke to-gray-50">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/auth/login" element={<LoginPage />} />
                <Route path="/auth/signup" element={<SignupPage />} />
                <Route path="/account" element={<AccountPage />} />
                <Route path="*" element={
                  <div className="min-h-screen pt-16 sm:pt-20 flex items-center justify-center">
                    <div className="text-center">
                      <i className="bi bi-exclamation-triangle text-6xl text-gray-400 mb-6"></i>
                      <h1 className="text-3xl font-bold text-gradient-neon mb-4">404 - Page Not Found</h1>
                      <p className="text-gray-500 mb-8">The page you're looking for doesn't exist.</p>
                      <a href="/" className="btn-primary inline-flex items-center">
                        <i className="bi bi-house mr-2"></i>
                        Go Home
                      </a>
                    </div>
                  </div>
                } />
              </Routes>
            </main>
            <Footer />
            <Toast />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
