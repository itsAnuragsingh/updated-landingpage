"use client"
import React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Search, User, Bell, ShoppingCart, Sparkles } from "lucide-react"

export function SiteHeader({ items }) {
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchValue, setSearchValue] = useState("")

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/60 backdrop-blur-xl"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,250,252,0.95) 100%)',
              boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.08)'
            }}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        
        {/* Logo Section */}
        <div className="flex items-center gap-3">
       
          <span className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
            NeuroInkX
          </span>
        </div>

        {/* Desktop Navigation & Search */}
        <div className="hidden lg:flex items-center gap-6 flex-1 max-w-2xl mx-8">
          
          {/* Enhanced Search Bar */}
          <motion.div 
            className="relative flex-1 max-w-md"
            initial={{ width: "300px" }}
            animate={{ width: searchOpen ? "400px" : "300px" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search services, locations..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setSearchOpen(false)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200/60 bg-white/80 backdrop-blur-sm text-sm placeholder-gray-500 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 focus:bg-white hover:bg-white/90"
                style={{
                  boxShadow: searchOpen 
                    ? '0 8px 30px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(59, 130, 246, 0.1)' 
                    : '0 2px 10px rgba(0, 0, 0, 0.04)'
                }}
              />
              
              {/* Search suggestions dropdown */}
              <AnimatePresence>
                {searchOpen && searchValue && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full mt-2 left-0 right-0 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50"
                    style={{
                      backdropFilter: 'blur(20px)',
                      background: 'rgba(255, 255, 255, 0.95)'
                    }}
                  >
                    <div className="p-2">
                      {['Home Cleaning', 'Beauty Services', 'AC Repair', 'Plumbing'].map((suggestion, idx) => (
                        <motion.button
                          key={suggestion}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="w-full text-left px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors text-sm text-gray-700 hover:text-gray-900"
                        >
                          <div className="flex items-center gap-3">
                            <Search className="h-4 w-4 text-gray-400" />
                            <span>{suggestion}</span>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Navigation Items */}
          <nav className="flex items-center gap-2">
            {items.map((it) => (
              <motion.button
                key={it.key}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm text-gray-700 transition-all duration-200 hover:bg-gray-50 hover:text-gray-900 relative overflow-hidden group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                />
                <span className="relative z-10">{it.icon}</span>
                <span className="relative z-10 font-medium">{it.title}</span>
              </motion.button>
            ))}
          </nav>
        </div>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          
          {/* Notifications */}
          <motion.button
            className="relative p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Bell className="h-5 w-5 text-gray-600" />
            <motion.div
              className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.button>

          {/* Cart */}
          <motion.button
            className="relative p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ShoppingCart className="h-5 w-5 text-gray-600" />
            <motion.div
              className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-blue-500 text-white text-xs rounded-full flex items-center justify-center font-medium"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 25 }}
            >
              2
            </motion.div>
          </motion.button>

          {/* Login Button */}
          <motion.button
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm text-white shadow-lg transition-all duration-300 overflow-hidden relative group"
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            }}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <User className="h-4 w-4 relative z-10" />
            <span className="relative z-10">Sign In</span>
            
            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(100deg, transparent 40%, rgba(255,255,255,0.3) 50%, transparent 60%)',
              }}
              animate={{
                x: ['-100%', '100%'],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 4,
                ease: "easeInOut"
              }}
            />
          </motion.button>
        </div>

        {/* Mobile hamburger */}
        <motion.button
          className="md:hidden inline-flex items-center justify-center rounded-xl p-2.5 text-gray-700 hover:bg-gray-50 transition-colors"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={open ? 'close' : 'menu'}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </motion.div>
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile sheet overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Enhanced Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="md:hidden relative z-50 border-t border-gray-200/60 backdrop-blur-xl"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,250,252,0.95) 100%)',
            }}
          >
            <div className="mx-auto max-w-7xl px-4 py-4 space-y-4">
              
              {/* Mobile Search */}
              <motion.div 
                className="relative"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search services..."
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </motion.div>

              {/* Mobile Navigation */}
              <div className="grid grid-cols-1 gap-2">
                {items.map((it, idx) => (
                  <motion.button
                    key={it.key}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + idx * 0.05 }}
                    className="flex items-center gap-4 rounded-xl border border-gray-200/60 bg-white/50 px-4 py-4 text-left text-sm text-gray-800 transition-all hover:bg-white hover:shadow-sm backdrop-blur-sm"
                  >
                    <span className="text-gray-600">{it.icon}</span>
                    <span className="font-medium">{it.title}</span>
                  </motion.button>
                ))}
              </div>

              {/* Mobile Action Buttons */}
              <motion.div 
                className="flex gap-3 pt-4 border-t border-gray-200/60"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <button className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors">
                  <Bell className="h-4 w-4" />
                  <span className="text-sm font-medium">Notifications</span>
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-white font-medium shadow-lg"
                        style={{
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        }}>
                  <User className="h-4 w-4" />
                  <span className="text-sm">Sign In</span>
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}