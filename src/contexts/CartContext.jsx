import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext.jsx'
import { supabase } from '../config/supabase.js'
import Cookies from 'js-cookie'
import { v4 as uuidv4 } from 'uuid'

const CartContext = createContext({})

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [], subtotal: 0 })
  const [loading, setLoading] = useState(false)
  const { user } = useAuth()

  const getGuestId = () => {
    let guestId = Cookies.get('guest_id')
    if (!guestId) {
      guestId = uuidv4()
      Cookies.set('guest_id', guestId, { expires: 30 })
    }
    return guestId
  }

  const calculateSubtotal = (items) => {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const loadCart = async () => {
    setLoading(true)
    try {
      const cartId = user ? user.id : getGuestId()
      const { data, error } = await supabase
        .from('carts')
        .select('*')
        .eq(user ? 'user_id' : 'guest_id', cartId)
        .single()

      if (data && data.items) {
        const items = Array.isArray(data.items) ? data.items : []
        setCart({
          items,
          subtotal: calculateSubtotal(items)
        })
      }
    } catch (error) {
      console.error('Error loading cart:', error)
    } finally {
      setLoading(false)
    }
  }

  const saveCart = async (items) => {
    try {
      const cartId = user ? user.id : getGuestId()
      const subtotal = calculateSubtotal(items)
      
      const cartData = {
        items,
        updated_at: new Date().toISOString()
      }

      if (user) {
        cartData.user_id = user.id
        cartData.guest_id = null
      } else {
        cartData.guest_id = cartId
        cartData.user_id = null
      }

      const { error } = await supabase
        .from('carts')
        .upsert(cartData, {
          onConflict: user ? 'user_id' : 'guest_id'
        })

      if (error) throw error

      setCart({ items, subtotal })
    } catch (error) {
      console.error('Error saving cart:', error)
    }
  }

  const addToCart = async (product, quantity = 1) => {
    const existingItemIndex = cart.items.findIndex(item => item.id === product.id)
    let newItems

    if (existingItemIndex >= 0) {
      newItems = [...cart.items]
      newItems[existingItemIndex].quantity += quantity
    } else {
      newItems = [...cart.items, { ...product, quantity }]
    }

    await saveCart(newItems)
  }

  const updateQuantity = async (productId, quantity) => {
    if (quantity <= 0) {
      await removeFromCart(productId)
      return
    }

    const newItems = cart.items.map(item =>
      item.id === productId ? { ...item, quantity } : item
    )

    await saveCart(newItems)
  }

  const removeFromCart = async (productId) => {
    const newItems = cart.items.filter(item => item.id !== productId)
    await saveCart(newItems)
  }

  const clearCart = async () => {
    await saveCart([])
  }

  const getCartCount = () => {
    return cart.items.reduce((total, item) => total + item.quantity, 0)
  }

  useEffect(() => {
    loadCart()
  }, [user])

  const value = {
    cart,
    loading,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getCartCount
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}
