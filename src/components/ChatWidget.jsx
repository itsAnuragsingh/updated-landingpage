"use client"

import { useState, useRef, useEffect } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { MessageCircle, Send, X, Mail, MessageSquare, User, Building, Phone } from "lucide-react"

export default function EnhancedChatWidget() {
  const [open, setOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("chat")
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hi! Welcome to NeuroInkx support. How can we help with your printing solutions today?" },
  ])
  const [chatInput, setChatInput] = useState("")
  const [emailForm, setEmailForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    subject: "",
    message: ""
  })
  const [isTyping, setIsTyping] = useState(false)
  const endRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [messages, open, activeTab])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const onSendChat = () => {
    const trimmed = chatInput.trim()
    if (!trimmed) return
    
    setMessages((m) => [...m, { role: "user", text: trimmed }])
    setChatInput("")
    setIsTyping(true)
    
    // Simulate typing and response
    setTimeout(() => {
      setIsTyping(false)
      const responses = [
        "Thanks for reaching out! A NeuroInkx specialist will connect with you shortly to discuss your printing needs.",
        "I've received your message. Our team will review your inquiry and provide personalized solutions within 24 hours.",
        "Great question! Let me connect you with our technical team who can provide detailed assistance with your printing requirements."
      ]
      const randomResponse = responses[Math.floor(Math.random() * responses.length)]
      setMessages((m) => [...m, { role: "bot", text: randomResponse }])
    }, 1200)
  }

  const onSubmitEmail = () => {
    if (!emailForm.name || !emailForm.email || !emailForm.subject || !emailForm.message) {
      return
    }
    // Simulate form submission
    setMessages((m) => [...m, 
      { role: "user", text: `Email inquiry submitted: ${emailForm.subject}` },
      { role: "bot", text: "Thank you for your detailed inquiry! We've received your message and will respond to your email within 24 hours." }
    ])
    setEmailForm({
      name: "",
      email: "",
      company: "",
      phone: "",
      subject: "",
      message: ""
    })
    setActiveTab("chat")
  }

  const handleEmailChange = (field, value) => {
    setEmailForm(prev => ({ ...prev, [field]: value }))
  }

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-[60]">
        <motion.button
          onClick={() => setOpen((o) => !o)}
          aria-label="Open NeuroInkx support"
          aria-expanded={open}
          className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <MessageCircle className="h-7 w-7 transition-transform group-hover:scale-110" />
          {!open && (
            <motion.div 
              className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          )}
        </motion.button>
      </div>

      {/* Chat Widget */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="chat-popup"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 280, damping: 25 }}
            className="fixed bottom-24 right-6 z-[60] w-[95vw] max-w-md overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xl backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="NeuroInkx support chat"
          >
            {/* Header */}
            <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg font-bold">NeuroInkx</div>
                  <div className="text-sm opacity-90">Support & Sales</div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close support chat"
                  className="rounded-full p-2 text-white/80 transition hover:bg-white/20 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              {/* Status indicator */}
              <div className="mt-2 flex items-center gap-2 text-sm">
                <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></div>
                <span className="opacity-90">We're online</span>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-200 bg-gray-50">
              <button
                onClick={() => setActiveTab("chat")}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === "chat"
                    ? "bg-white text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                <MessageSquare className="h-4 w-4" />
                Live Chat
              </button>
              <button
                onClick={() => setActiveTab("email")}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === "email"
                    ? "bg-white text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                <Mail className="h-4 w-4" />
                Email Us
              </button>
            </div>

            {/* Chat Tab Content */}
            {activeTab === "chat" && (
              <div className="flex flex-col">
                <div className="max-h-[55vh] min-h-[280px] overflow-y-auto px-4 py-4 space-y-3">
                  {messages.map((m, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                        m.role === "user"
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                          : "bg-gray-100 text-gray-800 border border-gray-200"
                      }`}>
                        {m.text}
                      </div>
                    </motion.div>
                  ))}
                  
                  {/* Typing indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-start"
                    >
                      <div className="bg-gray-100 border border-gray-200 rounded-2xl px-4 py-2.5">
                        <div className="flex space-x-1">
                          <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                          <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                          <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                  <div ref={endRef} />
                </div>
                
                {/* Chat Input */}
                <div className="flex items-end gap-3 border-t border-gray-200 p-4 bg-gray-50">
                  <input
                    ref={inputRef}
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && onSendChat()}
                    placeholder="Ask about our printing solutions..."
                    className="flex-1 rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400"
                  />
                  <button
                    onClick={onSendChat}
                    disabled={!chatInput.trim()}
                    aria-label="Send message"
                    className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md transition hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>
              </div>
            )}

            {/* Email Tab Content */}
            {activeTab === "email" && (
              <div className="p-4 space-y-4 max-h-[60vh] overflow-y-auto">
                <div className="grid grid-cols-1 gap-4">
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input
                      required
                      type="text"
                      placeholder="Your Name"
                      value={emailForm.name}
                      onChange={(e) => handleEmailChange("name", e.target.value)}
                      className="w-full rounded-xl border border-gray-200 pl-10 pr-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input
                      required
                      type="email"
                      placeholder="Email Address"
                      value={emailForm.email}
                      onChange={(e) => handleEmailChange("email", e.target.value)}
                      className="w-full rounded-xl border border-gray-200 pl-10 pr-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative">
                      <Building className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Company"
                        value={emailForm.company}
                        onChange={(e) => handleEmailChange("company", e.target.value)}
                        className="w-full rounded-xl border border-gray-200 pl-10 pr-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                    
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <input
                        type="tel"
                        placeholder="Phone"
                        value={emailForm.phone}
                        onChange={(e) => handleEmailChange("phone", e.target.value)}
                        className="w-full rounded-xl border border-gray-200 pl-10 pr-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                  </div>
                  
                  <input
                    required
                    type="text"
                    placeholder="Subject"
                    value={emailForm.subject}
                    onChange={(e) => handleEmailChange("subject", e.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                  />
                  
                  <textarea
                    required
                    rows={4}
                    placeholder="How can NeuroInkx help you with your printing needs?"
                    value={emailForm.message}
                    onChange={(e) => handleEmailChange("message", e.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition resize-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
                
                <button
                  onClick={onSubmitEmail}
                  className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 py-3 text-sm font-medium text-white shadow-md transition hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  Send Message
                </button>
                
                <div className="text-center text-xs text-gray-500">
                  We'll respond within 24 hours
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}