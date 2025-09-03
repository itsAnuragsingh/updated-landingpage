"use client"
import React from "react"

import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/effect-coverflow"
import "swiper/css/pagination"
import "swiper/css/navigation"
import { StarIcon, ArrowRight, Heart } from "lucide-react"
import { Autoplay, EffectCoverflow, Navigation, Pagination } from "swiper/modules"
import { Badge } from "@/components/ui/badge"

export const CardCarousel = ({ category, autoplayDelay = 2500, showPagination = true, showNavigation = true }) => {
  const [swiper, setSwiper] = React.useState(null)

  // Reset swiper when category changes
  React.useEffect(() => {
    if (swiper && category?.subServices?.length > 0) {
      swiper.update()
      setTimeout(() => {
        swiper.slideTo(0, 0) // Start from first slide
        if (swiper.autoplay) {
          swiper.autoplay.start()
        }
      }, 100)
    }
  }, [category, swiper])

  if (!category || !category.subServices) {
    return null
  }

  const css = `
    .swiper {
      width: 100%;
      max-width: 100%;
      padding-bottom: 64px;
      overflow: hidden;
    }
    
    .swiper-wrapper {
      align-items: center;
    }
    
    .swiper-slide {
      width: clamp(320px, 38vw, 480px) !important;
      flex-shrink: 0;
      height: auto;
      opacity: 0.65;
      transform: scale(0.88) rotateY(8deg);
      transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }

    .swiper-slide-active {
      opacity: 1;
      transform: scale(1) rotateY(0deg);
      z-index: 10;
    }

    .swiper-slide-next,
    .swiper-slide-prev {
      opacity: 0.8;
      transform: scale(0.92) rotateY(4deg);
    }

    .swiper-3d .swiper-slide-shadow-left,
    .swiper-3d .swiper-slide-shadow-right {
      background: linear-gradient(to right, rgba(0,0,0,0.2), transparent);
      border-radius: 24px;
    }

    .swiper-pagination {
      bottom: 20px;
    }

    .swiper-pagination-bullet {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      opacity: 0.4;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      transition: all 0.3s ease;
    }

    .swiper-pagination-bullet-active {
      opacity: 1;
      transform: scale(1.3);
      box-shadow: 0 0 20px rgba(102, 126, 234, 0.4);
    }

    .swiper-button-next,
    .swiper-button-prev {
      color: #667eea;
      background: rgba(255, 255, 255, 0.9);
      width: 50px;
      height: 50px;
      border-radius: 50%;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      transition: all 0.3s ease;
    }

    .swiper-button-next:hover,
    .swiper-button-prev:hover {
      transform: scale(1.1);
      box-shadow: 0 12px 40px rgba(102, 126, 234, 0.2);
    }

    .swiper-button-next:after,
    .swiper-button-prev:after {
      font-size: 18px;
      font-weight: bold;
    }

    /* Custom animation for shimmer effect */
    @keyframes shimmer {
      0% { transform: translateX(-100%) rotateY(0deg); }
      100% { transform: translateX(100%) rotateY(0deg); }
    }

    .animate-shimmer {
      animation: shimmer 1.5s ease-out;
    }

    /* Price badge animation */
    @keyframes priceFloat {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-2px); }
    }

    .price-float {
      animation: priceFloat 3s ease-in-out infinite;
    }
  `

  const renderServiceCard = (service) => (
    <div
      className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-white shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-purple-100/50"
      style={{
        background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
      }}
      aria-label={`${service.title} card`}
    >
      {/* Enhanced Image Container */}
      <div className="relative h-3/5 overflow-hidden rounded-t-3xl">
        <img
          src={service.image || "/placeholder.svg?height=800&width=640&query=service%20image%20full"}
          alt={service.title}
          fill
          className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
          priority={false}
        />

        {/* Modern Gradient Overlays */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />
        
        {/* Top Left Badge */}
        <div className="absolute left-4 top-4">
          {service.badge && (
            <Badge 
              className="border-0 bg-white/20 text-white backdrop-blur-md shadow-lg"
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
              }}
            >
              {service.badge}
            </Badge>
          )}
        </div>

        {/* Top Right Actions */}
        <div className="absolute right-4 top-4 flex items-center gap-2">
          {/* Rating Badge */}
          <div 
            className="flex items-center gap-1 rounded-full px-3 py-1.5 text-white shadow-lg"
            style={{
              background: 'rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <StarIcon className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-semibold">{service.rating}</span>
          </div>

          {/* Heart Button */}
          <button
            className="group/heart relative inline-flex h-10 w-10 items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
            style={{
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
            }}
            aria-label={`Add ${service.title} to wishlist`}
          >
            <Heart className="h-4 w-4 text-gray-600 transition-all duration-300 group-hover/heart:fill-red-500 group-hover/heart:text-red-500" />
          </button>
        </div>

        {/* Price Badge - Repositioned and Styled as Proper Badge */}
        {service.price && (
          <div className="absolute bottom-4 left-4 price-float">
            <Badge 
              className="border-0 px-3 py-2 text-white shadow-2xl transition-all duration-300 hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                fontSize: '14px',
                fontWeight: '700',
              }}
            >
              <span className="flex items-baseline gap-1">
                {service.price}
                {service.unit && (
                  <span className="text-xs opacity-80">/{service.unit}</span>
                )}
              </span>
            </Badge>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="relative h-2/5 p-6">
        <div className="space-y-3">
          <div>
            <h3 className="text-xl font-bold text-gray-900 line-clamp-1">{service.title}</h3>
            {service.subtitle && (
              <p className="text-sm text-gray-600 line-clamp-2 mt-1">{service.subtitle}</p>
            )}
          </div>

          {/* Features */}
          {service.features && service.features.length > 0 && (
            <div className="space-y-1">
              {service.features.slice(0, 2).map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></div>
                  <span className="text-xs text-gray-600">{feature}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modern Tilted Arrow CTA Button */}
        <div className="absolute bottom-6 right-6">
          <button
            className="group/cta relative inline-flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl hover:-translate-y-1"
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            }}
            aria-label={`Add ${service.title} to cart`}
          >
            <ArrowRight 
              className="h-6 w-6 text-white transition-transform duration-300 group-hover/cta:scale-110" 
              style={{ transform: 'rotate(-45deg)' }}
            />
            <div 
              className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover/cta:opacity-100"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.1) 100%)',
              }}
            />
          </button>
        </div>

        {/* Order Count */}
        {service.orders && (
          <div className="absolute bottom-6 left-6">
            <span className="text-xs text-gray-500 font-medium">
              {service.orders.toLocaleString()} orders
            </span>
          </div>
        )}
      </div>

      {/* Hover Effect Overlay */}
      <div 
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: 'linear-gradient(145deg, rgba(102,126,234,0.05) 0%, rgba(118,75,162,0.05) 100%)',
        }}
      />
    </div>
  )

  return (
    <div className="w-full" key={category.title}>
      <style>{css}</style>
      <Swiper
        onSwiper={setSwiper}
        spaceBetween={24}
        speed={800}
        autoplay={{
          delay: autoplayDelay,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
          stopOnLastSlide: false,
          waitForTransition: false,
        }}
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        loop={true}
        loopAdditionalSlides={3}
        slidesPerView="auto"
        watchOverflow={false}
        observer={true}
        observeParents={true}
        initialSlide={Math.floor(category.subServices.length / 2)}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 120,
          modifier: 2.8,
        }}
        pagination={
          showPagination
            ? {
                clickable: true,
                dynamicBullets: true,
                dynamicMainBullets: 3,
              }
            : false
        }
        navigation={
          showNavigation
            ? {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
              }
            : false
        }
        modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
      >
        {/* Triple slides for smoother infinite loop */}
        {[...category.subServices, ...category.subServices, ...category.subServices].map((service, index) => (
          <SwiperSlide key={`${category.title}-${service.id}-${index}`}>
            <div className="px-3">{renderServiceCard(service)}</div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}