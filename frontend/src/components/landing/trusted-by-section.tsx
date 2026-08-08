'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export function TrustedBySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

  const fakeLogos = [
    'TrustCommerce',
    'SafeMarket',
    'VerifyPay',
    'ShieldTech',
    'SecureFlow',
    'IntegrityAI',
  ];

  return (
    <section
      id="trusted-by"
      className="py-16 md:py-24 border-y border-border/40 relative overflow-hidden bg-background/50"
    >
      <div className="container mx-auto px-4 md:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-center text-center space-y-4 mb-12"
        >
          <span className="text-overline text-muted-foreground tracking-widest uppercase">
            Designed For
          </span>
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight">
            Modern Digital Marketplaces
          </h2>
        </motion.div>

        {/* Logo Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-full flex overflow-x-hidden"
        >
          {/* Gradient masks for smooth edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />

          <div className="flex items-center space-x-12 md:space-x-24 min-w-max animate-[marquee_30s_linear_infinite] px-12 md:px-24">
            {/* Double the logos to create seamless loop */}
            {[...fakeLogos, ...fakeLogos].map((logo, index) => (
              <div
                key={index}
                className="flex items-center justify-center opacity-40 hover:opacity-100 transition-opacity duration-300"
              >
                <span className="font-mono text-xl font-bold tracking-tighter text-foreground/80">
                  {logo}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
