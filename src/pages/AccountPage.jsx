import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext.jsx'
import { useCart } from '../contexts/CartContext.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Input from '../components/ui/Input.jsx'
import toast from 'react-hot-toast'

const AccountPage = () => {
  const { user, signOut } = useAuth()
  const { clearCart } = useCart()
  const [activeTab, setActiveTab] = useState('profile')
  const [profileData, setProfileData] = useState({
    name: user?.user_metadata?.name || '',
    email: user?.email || ''
  })

  const handleSignOut = async () => {
    try {
      await signOut()
      await clearCart()
      toast.success('Signed out successfully')
    } catch (error) {
      toast.error('Error signing out')
    }
  }

  const handleProfileUpdate = (e) => {
    e.preventDefault()
    toast.success('Profile updated successfully!')
  }

  const tabs = [
    { id: 'profile', label: 'Profile', icon: 'bi-person' },
    { id: 'orders', label: 'Orders', icon: 'bi-bag' },
    { id: 'addresses', label: 'Addresses', icon: 'bi-geo-alt' },
    { id: 'settings', label: 'Settings', icon: 'bi-gear' }
  ]

  const mockOrders = [
    {
      id: 'ORD-001',
      date: '2024-01-15',
      status: 'Delivered',
      total: 299.98,
      items: 2
    },
    {
      id: 'ORD-002',
      date: '2024-01-10',
      status: 'Shipped',
      total: 149.99,
      items: 1
    }
  ]

  return (
    <div className="min-h-screen pt-16 sm:pt-20 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gradient-neon">My Account</h1>
            <Button variant="ghost" onClick={handleSignOut}>
              <i className="bi bi-box-arrow-right mr-2"></i>
              Sign Out
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="p-6">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 rounded-full bg-electric-indigo flex items-center justify-center mx-auto mb-4">
                    <i className="bi bi-person-fill text-white text-2xl"></i>
                  </div>
                  <h2 className="font-semibold text-lg">{profileData.name}</h2>
                  <p className="text-sm text-gray-500">{profileData.email}</p>
                </div>

                <nav className="space-y-2">
                  {tabs.map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center px-4 py-3 rounded-xl transition-colors text-left ${
                        activeTab === tab.id
                          ? 'bg-electric-indigo text-white'
                          : 'hover:bg-white hover:bg-opacity-10'
                      }`}
                    >
                      <i className={`${tab.icon} mr-3`}></i>
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </Card>
            </div>

            {/* Content */}
            <div className="lg:col-span-3">
              <Card className="p-6">
                {activeTab === 'profile' && (
                  <div>
                    <h2 className="text-2xl font-semibold text-gradient-neon mb-6">Profile Information</h2>
                    <form onSubmit={handleProfileUpdate} className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">Full Name</label>
                        <Input
                          value={profileData.name}
                          onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="Enter your full name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Email</label>
                        <Input
                          type="email"
                          value={profileData.email}
                          onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="Enter your email"
                        />
                      </div>
                      <Button type="submit">
                        Update Profile
                      </Button>
                    </form>
                  </div>
                )}

                {activeTab === 'orders' && (
                  <div>
                    <h2 className="text-2xl font-semibold text-gradient-neon mb-6">Order History</h2>
                    <div className="space-y-4">
                      {mockOrders.map(order => (
                        <div key={order.id} className="border border-white border-opacity-10 rounded-xl p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold">Order {order.id}</span>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              order.status === 'Delivered' ? 'bg-neon-green text-soft-black' :
                              order.status === 'Shipped' ? 'bg-cyber-yellow text-soft-black' :
                              'bg-electric-indigo text-white'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-sm text-gray-500">
                            <span>{order.date} • {order.items} items</span>
                            <span className="font-semibold text-gradient-neon">${order.total}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'addresses' && (
                  <div>
                    <h2 className="text-2xl font-semibold text-gradient-neon mb-6">Saved Addresses</h2>
                    <div className="text-center py-12">
                      <i className="bi bi-geo-alt text-4xl text-gray-400 mb-4"></i>
                      <p className="text-gray-500 mb-4">No saved addresses yet</p>
                      <Button>
                        <i className="bi bi-plus mr-2"></i>
                        Add Address
                      </Button>
                    </div>
                  </div>
                )}

                {activeTab === 'settings' && (
                  <div>
                    <h2 className="text-2xl font-semibold text-gradient-neon mb-6">Account Settings</h2>
                    <div className="space-y-6">
                      <div className="flex items-center justify-between p-4 border border-white border-opacity-10 rounded-xl">
                        <div>
                          <h3 className="font-semibold">Email Notifications</h3>
                          <p className="text-sm text-gray-500">Receive updates about your orders</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-electric-indigo"></div>
                        </label>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border border-white border-opacity-10 rounded-xl">
                        <div>
                          <h3 className="font-semibold">Marketing Emails</h3>
                          <p className="text-sm text-gray-500">Receive promotional offers and updates</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-electric-indigo"></div>
                        </label>
                      </div>

                      <div className="pt-6 border-t border-white border-opacity-10">
                        <Button variant="danger">
                          <i className="bi bi-trash mr-2"></i>
                          Delete Account
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AccountPage
