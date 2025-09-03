"use client"

import React from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { ArrowRight, Globe, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PointerHighlight } from "./pointer-highlight"
import WrapButton from "./wrap-button"
// import { TextFlipper } from "@/components/ui/text-flipper"



export const HeroParallax = ({ products }) => {
  const firstRow = products.slice(0, 5)
  const secondRow = products.slice(5, 10)
  const thirdRow = products.slice(10, 15)

  const ref = React.useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const springConfig = { stiffness: 300, damping: 30, bounce: 0 }

  const translateX = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1000]), springConfig)
  const translateXReverse = useSpring(useTransform(scrollYProgress, [0, 1], [0, -1000]), springConfig)
  const rotateX = useSpring(useTransform(scrollYProgress, [0, 0.2], [12, 0]), springConfig)
  const opacity = useSpring(useTransform(scrollYProgress, [0, 0.2], [0.3, 1]), springConfig)
  const rotateZ = useSpring(useTransform(scrollYProgress, [0, 0.2], [12, 0]), springConfig)
  const translateY = useSpring(useTransform(scrollYProgress, [0, 0.2], [-180, 0]), springConfig)

  return (
    <div
      ref={ref}
      className="relative min-h-[200vh] py-16 md:pt-5 md:pb-20 overflow-hidden bg-background antialiased flex flex-col [perspective:1000px] [transform-style:preserve-3d]"
      aria-label="Featured products with parallax"
    >
      {/* Move marquee to top */}
      <div className="mx-auto w-full max-w-[95vw] px-4 md:px-6 mb-12 md:mb-16">
        <CardMarquee products={products} />
      </div>
      
      <Header />

      <motion.div
        style={{
          rotateX,
          rotateZ,
          translateY,
          opacity,
        }}
      >
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-6 md:space-x-10 lg:space-x-16 mb-10 md:mb-16">
          {firstRow.map((product) => (
            <ProductCard product={product} translate={translateX} key={product.title} />
          ))}
        </motion.div>

        <motion.div className="flex flex-row space-x-6 md:space-x-10 lg:space-x-16 mb-10 md:mb-16">
          {secondRow.map((product) => (
            <ProductCard product={product} translate={translateXReverse} key={product.title} />
          ))}
        </motion.div>

        <motion.div className="flex flex-row-reverse space-x-reverse space-x-6 md:space-x-10 lg:space-x-16">
          {thirdRow.map((product) => (
            <ProductCard product={product} translate={translateX} key={product.title} />
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}

const Header = () => {
  return (
    <header className="max-w-7xl mx-auto w-full px-4 md:px-6 py-6 md:py-12 z-10">
      <p className="text-sm md:text-base text-foreground/90 text-pretty">{"All your ideas printed to life with"}</p>
      <h1 className="text-balance text-3xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mt-2">
        {/* <TextFlipper text="NeuroInk" className="pr-1" /> */}
        <PointerHighlight>
       <h1 className="px-4 py-2 text-orange-500">NeuroInkX</h1>
        </PointerHighlight>
        
      </h1>
      <p className="max-w-2xl text-pretty text-foreground md:text-lg mt-4">
        {"Trust us to print the ideas of your dreams with AI, AR, and 3D—crafted with precision."}
      </p>

      <div className="mt-6">
        {/* <Button
          asChild
          size="lg"
          variant="default"
          className="relative overflow-hidden rounded-full bg-primary text-primary-foreground shadow-lg ring-1 ring-primary/50
                     hover:bg-primary/90 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition"
        >
          <a href="#services" aria-label="Get started by exploring services" className="inline-flex items-center">
            Get Started
            <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </Button> */}
        <WrapButton className="mt-3 " href="/landing" >
            <Globe className="animate-spin " />
            Get started
        </WrapButton>
      </div>
    </header>
  )
}

export const ProductCard = ({
  product,
  translate,
}) => {
  const raw = Number(product.rating)
  const rating = Number.isFinite(raw) ? Math.min(5, Math.max(0, Math.round(raw))) : 0
  const filled = Array.from({ length: rating })
  const empty = Array.from({ length: 5 - rating })
  const price = product.price ?? "49"

  return (
    <motion.article
      style={{ x: translate }}
      whileHover={{ y: -12 }}
      className="group relative h-80 w-[22rem] md:h-96 md:w-[28rem] shrink-0"
      aria-label={product.title}
    >
      <div className="h-full w-full rounded-2xl border border-border bg-card text-card-foreground shadow-sm overflow-hidden">
        {/* Card media */}
        <a href={product.link} className="block relative h-1/2" aria-label={`Open ${product.title}`}>
          <img
            src={product.thumbnail || "/placeholder.svg?height=400&width=600&query=ecommerce product image"}
            alt={product.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            height={400}
            width={600}
          />
          {/* Subtle gradient to keep media looking good and text readable if needed */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 to-transparent group-hover:from-black/45 transition-colors" />
        </a>

        {/* Card content */}
        <div className="h-1/2 p-4 md:p-6 flex items-end">
          <div className="flex w-full items-center justify-between">
            <div className="min-w-0">
              <h3 className="text-lg md:text-xl font-semibold truncate">{product.title}</h3>
              <div className="mt-1 flex items-center gap-2">
                <div className="flex items-center text-yellow-500">
                  {filled.map((_, i) => (
                    <Star key={`filled-${i}`} className="h-4 w-4 fill-current" />
                  ))}
                  {empty.map((_, i) => (
                    <Star key={`empty-${i}`} className="h-4 w-4 text-muted-foreground" />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">(120)</span>
              </div>
              <p className="mt-1 text-sm font-medium text-foreground">{`From $${price}`}</p>
            </div>

            {/* Circular Add-to-cart style button with tilted arrow */}
            <a
              href={product.link}
              aria-label={`Add ${product.title} to cart`}
              className="relative inline-flex items-center justify-center h-10 w-10 md:h-12 md:w-12 rounded-full
                         bg-primary text-primary-foreground shadow-md ring-1 ring-primary
                         transition-transform hover:scale-105 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ArrowRight className="-rotate-45 h-5 w-5 md:h-6 md:w-6" />
              <span className="sr-only">Add to cart</span>
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

const CardMarquee = ({ products }) => {
  // use a small curated slice; duplicate to create seamless loop
  const row = products.slice(0, Math.min(6, products.length))
  const loop = [...row, ...row]

  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <motion.div
        className="flex items-center gap-6 p-6 w-[200%]" // twice content to allow -50% shift
        // animate -50% to land exactly at start of the duplicated set (seamless)
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 35, ease: "linear", repeat: Number.POSITIVE_INFINITY }}
        aria-label="Featured product marquee"
      >
        {loop.map((p, i) => (
          <MarqueeCard key={`${p.title}-${i}`} product={p} />
        ))}
      </motion.div>
    </div>
  )
}

const MarqueeCard = ({ product }) => {
  const raw = Number(product.rating)
  const rating = Number.isFinite(raw) ? Math.min(5, Math.max(0, Math.round(raw))) : 0
  const filled = Array.from({ length: rating })
  const empty = Array.from({ length: 5 - rating })
  const price = product.price ?? "49"

  return (
    <article className="group relative w-64 h-80 shrink-0 rounded-xl border border-border bg-card text-card-foreground shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
      {/* Product Image - Square aspect ratio */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={product.thumbnail || "/placeholder.svg?height=400&width=400&query=ecommerce product image"}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          height={400}
          width={400}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent group-hover:from-black/50 transition-colors" />
        
        {/* Quick action button overlay */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <a
            href={product.link}
            aria-label={`Quick view ${product.title}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow-md ring-1 ring-white/20 backdrop-blur-sm transition-transform hover:scale-105 hover:bg-white"
          >
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col justify-between h-32">
        <div>
          <h3 className="text-base font-semibold line-clamp-2 mb-2">{product.title}</h3>
          
          {/* Rating */}
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center text-yellow-500">
              {filled.map((_, i) => (
                <Star key={`filled-${i}`} className="h-3 w-3 fill-current" />
              ))}
              {empty.map((_, i) => (
                <Star key={`empty-${i}`} className="h-3 w-3 text-muted-foreground" />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">(120)</span>
          </div>
        </div>

        {/* Price and CTA */}
        <div className="flex items-center justify-between">
          <p className="text-lg font-bold text-primary">${price}</p>
          <a
            href={product.link}
            aria-label={`Add ${product.title} to cart`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md ring-1 ring-primary transition-all hover:scale-105 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ArrowRight className="-rotate-45 h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  )
}

export default HeroParallax