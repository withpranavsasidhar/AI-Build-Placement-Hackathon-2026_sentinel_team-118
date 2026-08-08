'use client';

import { motion } from 'framer-motion';
import { ShieldAlert, Shield, ArrowLeft, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
      {/* Background "403" and abstract shapes */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
        <motion.div 
          animate={{
            opacity: [0.03, 0.06, 0.03],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-[15rem] md:text-[20rem] font-bold text-muted-foreground/5 select-none absolute"
        >
          403
        </motion.div>
        
        {/* Animated shield pattern */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0.1, rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 50 + i * 10, repeat: Infinity, ease: 'linear' }}
            className="absolute opacity-[0.02] text-primary"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              transform: `scale(${1 + Math.random() * 3})`,
            }}
          >
            <Shield className="w-64 h-64" />
          </motion.div>
        ))}
      </div>

      <div className="z-10 w-full max-w-lg p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' as const }}
          className="flex flex-col items-center text-center space-y-6"
        >
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold tracking-tight">Sentinel</span>
          </div>

          <div className="sentinel-card p-8 md:p-10 w-full rounded-2xl border border-destructive/20 bg-background/60 backdrop-blur-xl shadow-2xl flex flex-col items-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-destructive/40 via-destructive to-destructive/40" />

            <motion.div
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
              className="w-24 h-24 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mb-6"
            >
              <ShieldAlert className="w-12 h-12" />
            </motion.div>

            <h1 className="text-3xl font-bold mb-3 text-foreground tracking-tight">Access Denied</h1>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              You don't have permission to access this resource. If you believe this is an error, please contact your administrator.
            </p>

            <div className="w-full flex flex-col sm:flex-row gap-4">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                <Link href="/dashboard" className="block">
                  <Button className="w-full" size="lg">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Return to Dashboard
                  </Button>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                <Button className="w-full" variant="outline" size="lg">
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Support
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
