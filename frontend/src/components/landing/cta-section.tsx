'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="cta" className="relative py-32 overflow-hidden bg-background">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-background/95 pointer-events-none z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none z-0" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
            <span className="block mb-2">Trust Every Decision.</span>
            <span className="block text-gradient">Protect Every Marketplace.</span>
          </h2>
          
          <p className="mt-6 text-xl leading-8 text-muted-foreground">
            Join the next generation of Trust & Safety intelligence.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#"
              className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all w-full sm:w-auto"
            >
              Request Demo
              <ArrowRight className="ml-2 -mr-1 h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#"
              className="inline-flex items-center justify-center rounded-md bg-background px-8 py-3.5 text-sm font-semibold text-foreground shadow-sm ring-1 ring-inset ring-border hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 transition-all w-full sm:w-auto"
            >
              Explore Platform
              <ExternalLink className="ml-2 -mr-1 h-4 w-4 text-muted-foreground" aria-hidden="true" />
            </Link>
          </div>
          
          <p className="mt-8 text-sm text-muted-foreground flex items-center justify-center gap-2 flex-wrap">
            <span>No credit card required</span>
            <span className="hidden sm:inline">&bull;</span>
            <span>Free trial available</span>
            <span className="hidden sm:inline">&bull;</span>
            <span>Enterprise ready</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
