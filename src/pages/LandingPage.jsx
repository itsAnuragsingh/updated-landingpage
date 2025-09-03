"use client"

import { useState } from "react"
import { FileText, Package, SparklesIcon, Wrench, Zap, ArrowRight, Search } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"

import { CardCarousel } from "@/components/ui/card-carousel"
import { SiteHeader } from "@/components/site-header"

import { HeroParallax } from "@/components/ui/hero-parallax"
import EnhancedChatWidget from "../components/ChatWidget"


const serviceCategories = {
  "document-printing": {
    title: "Document Printing",
    description:
      "Professional document printing with crystal-clear text and vibrant colors. From academic reports to business presentations, we deliver excellence on every page.",
    mainImage: "/dc.png",
    accentColor: "blue",
    subServices: [
      {
        id: 1,
        title: "Premium Printouts",
        subtitle: "High-quality document printing",
        price: "₹2",
        unit: "/page",
        originalPrice: "₹5",
        image: "/document-printing/printouts.png",
        rating: 4.8,
        orders: 2340,
        features: ["Double-sided available", "Multiple paper types", "Same-day delivery"],
        badge: "Best Seller",
      },
      {
        id: 2,
        title: "Custom Textbooks",
        subtitle: "Personalized learning materials",
        price: "₹150",
        unit: "/book",
        originalPrice: "₹250",
        image: "/document-printing/textbooks.png",
        rating: 4.9,
        orders: 156,
        features: ["Custom binding", "Durable covers", "Bulk discounts"],
        badge: "Premium",
      },
      {
        id: 3,
        title: "Professional ID Cards",
        subtitle: "Secure identification solutions",
        price: "₹50",
        unit: "/card",
        originalPrice: "₹80",
        image: "/document-printing/idcards.png",
        rating: 4.7,
        orders: 890,
        features: ["Laminated finish", "RFID options", "Express delivery"],
      },
      {
        id: 4,
        title: "Business Cards",
        subtitle: "Make lasting impressions",
        price: "₹4",
        unit: "/card",
        originalPrice: "₹7",
        image: "/document-printing/visitingcards.png",
        rating: 4.6,
        orders: 1250,
        features: ["Premium cardstock", "UV coating", "Multiple designs"],
        badge: "Popular",
      },
      {
        id: 5,
        title: "Corporate Letterheads",
        subtitle: "Professional correspondence",
        price: "₹5",
        unit: "/page",
        originalPrice: "₹8",
        image: "/document-printing/letterheads.png",
        rating: 4.8,
        orders: 670,
        features: ["Watermark options", "Embossed finish", "Bulk orders"],
      },
    ],
  },

  "bulk-printing": {
    title: "Bulk Printing",
    description:
      "Large-scale printing solutions for events, marketing campaigns, and business promotions. From eye-catching banners to professional brochures, we handle volume with precision.",
    mainImage: "/sub-main.png",
    accentColor: "blue",
    subServices: [
      {
        id: 1,
        title: "Event Banners",
        subtitle: "Weather-resistant outdoor displays",
        price: "₹15",
        unit: "/sq ft",
        originalPrice: "₹25",
        image: "/bulk-printing/banners.png",
        rating: 4.9,
        orders: 450,
        features: ["Weather-proof", "HD printing", "Easy installation"],
        badge: "Trending",
      },
      {
        id: 2,
        title: "Flex Boards",
        subtitle: "Durable advertising solutions",
        price: "₹12",
        unit: "/sq ft",
        originalPrice: "₹20",
        image: "/bulk-printing/flex-boards.png",
        rating: 4.7,
        orders: 320,
        features: ["UV resistant", "Lightweight", "Custom sizes"],
      },
      {
        id: 3,
        title: "Wedding Invitations",
        subtitle: "Elegant celebration cards",
        price: "₹8",
        unit: "/card",
        originalPrice: "₹15",
        image: "/bulk-printing/marriage-cards.png",
        rating: 4.9,
        orders: 280,
        features: ["Foil stamping", "Embossed details", "RSVP tracking"],
        badge: "Luxury",
      },
      {
        id: 4,
        title: "Product Labels",
        subtitle: "Professional packaging solutions",
        price: "₹2",
        unit: "/label",
        originalPrice: "₹4",
        image: "/bulk-printing/labels.png",
        rating: 4.6,
        orders: 1580,
        features: ["Waterproof", "Custom shapes", "Adhesive options"],
      },
      {
        id: 5,
        title: "Marketing Brochures",
        subtitle: "Compelling business materials",
        price: "₹3",
        unit: "/page",
        originalPrice: "₹6",
        image: "/bulk-printing/brouchers.png",
        rating: 4.8,
        orders: 920,
        features: ["Glossy finish", "Tri-fold options", "Bulk pricing"],
        badge: "Business",
      },
      {
        id: 6,
        title: "Promotional Flyers",
        subtitle: "Cost-effective marketing",
        price: "₹1.5",
        unit: "/page",
        originalPrice: "₹3",
        image: "/bulk-printing/flyers.png",
        rating: 4.5,
        orders: 2100,
        features: ["Quick turnaround", "Bulk discounts", "Multiple sizes"],
      },
    ],
  },

  "accessory-printing": {
    title: "Accessory Printing",
    description:
      "Transform ordinary items into extraordinary personalized accessories. From custom apparel to unique gifts, bring your creativity to life with our premium printing technology.",
    mainImage: "/acc.png",
    accentColor: "blue",
    subServices: [
      {
        id: 1,
        title: "Custom T-shirts",
        subtitle: "Wear your personality",
        price: "₹150",
        unit: "/piece",
        originalPrice: "₹250",
        image: "/accessory-printing/custom-tshirts.webp",
        rating: 4.8,
        orders: 1890,
        features: ["100% cotton", "DTG printing", "Size XS-5XL"],
        badge: "Bestseller",
      },
      {
        id: 2,
        title: "Anime Collection",
        subtitle: "Otaku-approved designs",
        price: "₹200",
        unit: "/piece",
        originalPrice: "₹350",
        image: "/accessory-printing/anime-tshirts.jpg",
        rating: 4.9,
        orders: 750,
        features: ["Licensed designs", "Fade-resistant", "Soft fabric"],
        badge: "Limited",
      },
      {
        id: 3,
        title: "Custom Jackets",
        subtitle: "Style meets comfort",
        price: "₹400",
        unit: "/piece",
        originalPrice: "₹650",
        image: "/accessory-printing/jackets.webp",
        rating: 4.7,
        orders: 230,
        features: ["Weather-resistant", "Embroidery options", "Premium zippers"],
      },
      {
        id: 4,
        title: "Designer Caps",
        subtitle: "Top off your look",
        price: "₹80",
        unit: "/piece",
        originalPrice: "₹120",
        image: "/accessory-printing/caps.jpg",
        rating: 4.6,
        orders: 1120,
        features: ["Adjustable fit", "UV protection", "Breathable fabric"],
      },
      {
        id: 5,
        title: "Utility Bags",
        subtitle: "Functional fashion",
        price: "₹120",
        unit: "/piece",
        originalPrice: "₹180",
        image: "/accessory-printing/bags.png",
        rating: 4.7,
        orders: 560,
        features: ["Water-resistant", "Multiple pockets", "Reinforced handles"],
      },
      {
        id: 6,
        title: "Eco Tote Bags",
        subtitle: "Sustainable style",
        price: "₹249",
        unit: "/piece",
        originalPrice: "₹350",
        image: "/accessory-printing/tote-bags.webp",
        rating: 4.8,
        orders: 890,
        features: ["Organic cotton", "Large capacity", "Eco-friendly inks"],
        badge: "Eco",
      },
      {
        id: 7,
        title: "Personalized Gifts",
        subtitle: "Memories that last",
        price: "₹249",
        unit: "/piece",
        originalPrice: "₹400",
        image: "/accessory-printing/custom-gifts.webp",
        rating: 4.9,
        orders: 340,
        features: ["Custom engraving", "Gift packaging", "Photo printing"],
        badge: "Gift",
      },
      {
        id: 8,
        title: "Memory Frames",
        subtitle: "Preserve precious moments",
        price: "₹299",
        unit: "/piece",
        originalPrice: "₹450",
        image: "/accessory-printing/photo-frames.webp",
        rating: 4.8,
        orders: 670,
        features: ["Multiple sizes", "Digital printing", "Premium materials"],
      },
    ],
  },

  "advanced-printing": {
    title: "Advanced Printing",
    description:
      "Cutting-edge technology meets creative innovation. From AI-powered designs to 3D manufacturing, we're pushing the boundaries of what's possible in the printing world.",
    mainImage: "/advanced-main.png",
    accentColor: "blue",
    subServices: [
      {
        id: 1,
        title: "AI Design Studio",
        subtitle: "Intelligence meets creativity",
        price: "₹500",
        unit: "/project",
        originalPrice: "₹800",
        image: "/ai-printing.png",
        rating: 4.9,
        orders: 120,
        features: ["GPT-powered designs", "Auto optimization", "Style transfer"],
        badge: "New",
      },
      {
        id: 2,
        title: "AR Experience",
        subtitle: "Reality enhanced printing",
        price: "₹800",
        unit: "/project",
        originalPrice: "₹1200",
        image: "/ar-printing.png",
        rating: 4.8,
        orders: 85,
        features: ["Interactive elements", "Mobile compatible", "Custom triggers"],
        badge: "Innovation",
      },
      {
        id: 3,
        title: "3D Prototyping",
        subtitle: "Ideas made tangible",
        price: "₹50",
        unit: "/gram",
        originalPrice: "₹80",
        image: "/3d-printing.png",
        rating: 4.7,
        orders: 190,
        features: ["PLA/ABS materials", "High precision", "Post-processing"],
      },
      {
        id: 4,
        title: "Metal 3D Printing",
        subtitle: "Industrial-grade solutions",
        price: "₹200",
        unit: "/gram",
        originalPrice: "₹300",
        image: "/3d-metal.png",
        rating: 4.9,
        orders: 45,
        features: ["Titanium/Steel", "Aerospace quality", "Complex geometries"],
        badge: "Pro",
      },
      {
        id: 5,
        title: "3D Infrastructure",
        subtitle: "Large-scale manufacturing",
        price: "₹1000",
        unit: "/project",
        originalPrice: "₹1500",
        image: "/3d-infra.png",
        rating: 4.8,
        orders: 25,
        features: ["Architectural models", "Prototyping", "Custom materials"],
      },
      {
        id: 6,
        title: "IoT Integration",
        subtitle: "Smart printing solutions",
        price: "₹2000",
        unit: "/setup",
        originalPrice: "₹3000",
        image: "/iot.png",
        rating: 4.9,
        orders: 60,
        features: ["Remote monitoring", "Auto-reorder", "Analytics dashboard"],
        badge: "Smart",
      },
    ],
  },
}

const categories = {
  document: {
    title: "Document",
    icon: <FileText className="w-5 h-5" />,
    category: serviceCategories["document-printing"],
  },
  bulk: {
    title: "Bulk",
    icon: <Package className="w-5 h-5" />,
    category: serviceCategories["bulk-printing"],
  },
  accessory: {
    title: "Accessory",
    icon: <Wrench className="w-5 h-5" />,
    category: serviceCategories["accessory-printing"],
  },
  advanced: {
    title: "Advanced",
    icon: <Zap className="w-5 h-5" />,
    category: serviceCategories["advanced-printing"],
  },
}

const images = [
  "https://assets.aceternity.com/cloudinary_bkp/3d-card.png",
  "https://assets.aceternity.com/animated-modal.png",
  "https://assets.aceternity.com/animated-testimonials.webp",
  "https://assets.aceternity.com/cloudinary_bkp/Tooltip_luwy44.png",
  "https://assets.aceternity.com/github-globe.png",
  "https://assets.aceternity.com/glare-card.png",
  "https://assets.aceternity.com/layout-grid.png",
  "https://assets.aceternity.com/flip-text.png",
  "https://assets.aceternity.com/hero-highlight.png",
  "https://assets.aceternity.com/carousel.webp",
  "https://assets.aceternity.com/placeholders-and-vanish-input.png",
  "https://assets.aceternity.com/shooting-stars-and-stars-background.png",
  "https://assets.aceternity.com/signup-form.png",
  "https://assets.aceternity.com/cloudinary_bkp/stars_sxle3d.png",
  "https://assets.aceternity.com/spotlight-new.webp",
  "https://assets.aceternity.com/cloudinary_bkp/Spotlight_ar5jpr.png",
  "https://assets.aceternity.com/cloudinary_bkp/Parallax_Scroll_pzlatw_anfkh7.png",
  "https://assets.aceternity.com/tabs.png",
  "https://assets.aceternity.com/cloudinary_bkp/Tracing_Beam_npujte.png",
  "https://assets.aceternity.com/cloudinary_bkp/typewriter-effect.png",
  "https://assets.aceternity.com/glowing-effect.webp",
  "https://assets.aceternity.com/hover-border-gradient.png",
  "https://assets.aceternity.com/cloudinary_bkp/Infinite_Moving_Cards_evhzur.png",
  "https://assets.aceternity.com/cloudinary_bkp/Lamp_hlq3ln.png",
  "https://assets.aceternity.com/macbook-scroll.png",
  "https://assets.aceternity.com/cloudinary_bkp/Meteors_fye3ys.png",
  "https://assets.aceternity.com/cloudinary_bkp/Moving_Border_yn78lv.png",
  "https://assets.aceternity.com/multi-step-loader.png",
  "https://assets.aceternity.com/vortex.png",
  "https://assets.aceternity.com/wobble-card.png",
  "https://assets.aceternity.com/world-map.webp",
]

const products = [
  // Accessory Printing
  {
    title: "Custom T-shirts",
    link: "#",
    thumbnail: "/accessory-printing/custom-tshirts.webp",
    price: "₹150",
    rating: 4.8,
  },
  {
    title: "Anime Collection",
    link: "#",
    thumbnail: "/accessory-printing/anime-tshirts.jpg",
    price: "₹200",
    rating: 4.9,
  },
  {
    title: "Custom Jackets",
    link: "#",
    thumbnail: "/accessory-printing/jackets.webp",
    price: "₹400",
    rating: 4.8,
  },
  
  // Document Printing
  {
    title: "Premium Printouts",
    link: "#",
    thumbnail: "/document-printing/printouts.png",
    price: "₹2",
    rating: 4.8,
  },
  {
    title: "Business Cards",
    link: "#",
    thumbnail: "/document-printing/visitingcards.png",
    price: "₹4",
    rating: 4.6,
  },
  {
    title: "Custom Textbooks",
    link: "#",
    thumbnail: "/document-printing/textbooks.png",
    price: "₹150",
    rating: 4.9,
  },
  // Bulk Printing
  {
    title: "Event Banners",
    link: "#",
    thumbnail: "/bulk-printing/banners.png",
    price: "₹15",
    rating: 4.9,
  },
  {
    title: "Marketing Brochures",
    link: "#",
    thumbnail: "/bulk-printing/brouchers.png",
    price: "₹3",
    rating: 4.8,
  },
  {
    title: "Promotional Flyers",
    link: "#",
    thumbnail: "/bulk-printing/flyers.png",
    price: "₹1.5",
    rating: 4.5,
  },
  // More Accessory Printing
  {
    title: "Designer Caps",
    link: "#",
    thumbnail: "/accessory-printing/caps.jpg",
    price: "₹80",
    rating: 4.6,
  },
  {
    title: "Personalized Gifts",
    link: "#",
    thumbnail: "/accessory-printing/custom-gifts.webp",
    price: "₹249",
    rating: 4.9,
  },
  // More Document Printing
  {
    title: "Professional ID Cards",
    link: "#",
    thumbnail: "/document-printing/idcards.png",
    price: "₹50",
    rating: 4.7,
  },
   {
    title: "Designer Caps",
    link: "#",
    thumbnail: "/accessory-printing/caps.jpg",
    price: "₹80",
    rating: 4.6,
  },
  {
    title: "Marketing Brochures",
    link: "#",
    thumbnail: "/bulk-printing/brouchers.png",
    price: "₹3",
    rating: 4.8,
  },
    {
    title: "Anime Collection",
    link: "#",
    thumbnail: "/accessory-printing/anime-tshirts.jpg",
    price: "₹200",
    rating: 4.9,
  },
]

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState("accessory")
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  
  return (
    <div className="min-h-screen bg-background">
      {/* Fixed Header */}
      <SiteHeader
        items={Object.entries(categories).map(([key, cat]) => ({
          key,
          title: cat.title,
          icon: cat.icon,
        }))}
      />
       
      {/* Hero Section with tight spacing */}
      <main className="relative">
        {/* Hero Parallax - Remove extra padding */}
        <section className="relative">
          <HeroParallax products={products} />
        </section>

        {/* Services Section - Seamless connection */}
        <section id="services" className="relative bg-background py-16 -mt-20 z-10">
          <div className="container mx-auto px-4 max-w-7xl">
            
            
            
            {/* Service Category Tabs */}
            <div className="flex justify-center mb-12">
              <div className="relative inline-flex bg-white p-2 rounded-2xl shadow-2xl border border-gray-200">
                {Object.entries(categories).map(([key, category]) => {
                  const active = activeTab === key
                  return (
                    <button
                      key={key}
                      onClick={() => setActiveTab(key)}
                      className={`relative flex items-center space-x-2 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
                        active ? "text-white" : "text-gray-700 hover:text-gray-900"
                      }`}
                      aria-pressed={active}
                      aria-label={`Show ${category.title} services`}
                    >
                      {active && (
                        <motion.span
                          layoutId="activeTab"
                          className="absolute inset-0 rounded-xl bg-green-600 shadow-lg"
                          transition={{ type: "spring", stiffness: 300, damping: 24 }}
                        />
                      )}
                      <span className="relative z-10 flex items-center space-x-2">
                        {category.icon}
                        <span className="font-medium">{category.title}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
            

            {/* Service Cards Carousel */}
            <div className="w-full">
              <div className="min-h-[500px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  >
                    <CardCarousel
                      category={categories[activeTab].category}
                      autoplayDelay={2500}
                      showPagination={true}
                      showNavigation={true}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Chat Widget */}
    <EnhancedChatWidget/>
    </div>
  )
}