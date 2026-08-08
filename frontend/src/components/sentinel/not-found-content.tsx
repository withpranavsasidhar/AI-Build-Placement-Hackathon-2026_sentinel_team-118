'use client';

import { motion } from 'framer-motion';
import { Compass, Shield, Home, LayoutDashboard, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

export function NotFoundContent() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
      {/* Background 404 and shapes */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
        {/* Animated background orbs */}
        <motion.div 
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" 
        />
        <motion.div 
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.04, 0.08, 0.04],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" 
        />
        
        {/* Floating geometric shapes */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 100 }}
            animate={{ 
              opacity: 0.03, 
              y: -100,
              rotate: 360,
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 10 + i * 2, 
              repeat: Infinity, 
              ease: 'linear',
              repeatType: "reverse"
            }}
            className={`absolute border border-primary ${i % 2 === 0 ? 'rounded-full' : 'rounded-lg'}`}
            style={{
              width: `${50 + i * 20}px`,
              height: `${50 + i * 20}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="z-10 w-full max-w-lg p-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' as const }}
          className="flex flex-col items-center text-center space-y-6"
        >
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold tracking-tight">Sentinel</span>
          </div>

          <div className="w-full flex flex-col items-center">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="relative mb-6 flex justify-center items-center"
            >
              <h1 className="text-8xl md:text-9xl font-bold text-gradient leading-none">
                404
              </h1>
              <Compass className="absolute text-muted-foreground/20 w-32 h-32 md:w-40 md:h-40 -z-10 animate-[spin_20s_linear_infinite]" />
            </motion.div>

            <h2 className="text-3xl font-semibold mb-3">Page Not Found</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              The page you're looking for doesn't exist or has been moved.
            </p>

            <div className="w-full max-w-sm mb-10 relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              </div>
              <Input 
                type="text" 
                placeholder="Search for what you need..." 
                className="pl-10 h-12 bg-background/50 border-border/50 focus-visible:ring-primary/50 rounded-xl"
              />
            </div>

            <div className="w-full flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link href="/" className="block">
                  <Button size="lg" className="rounded-full px-8">
                    <Home className="w-4 h-4 mr-2" />
                    Return Home
                  </Button>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link href="/dashboard" className="block">
                  <Button variant="outline" size="lg" className="rounded-full px-8 bg-background/50 backdrop-blur-sm">
                    <LayoutDashboard className="w-4 h-4 mr-2" />
                    Go to Dashboard
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
