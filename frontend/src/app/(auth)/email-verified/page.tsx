'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function EmailVerifiedPage() {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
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
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-success/5 rounded-full blur-3xl" 
        />
      </div>

      <div className="z-10 w-full max-w-md p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' as const }}
          className="flex flex-col items-center text-center space-y-6"
        >
          {/* Logo */}
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold tracking-tight">Sentinel</span>
          </div>

          {/* Card */}
          <div className="sentinel-card p-8 w-full rounded-xl border border-border/50 bg-background/50 backdrop-blur-xl shadow-xl flex flex-col items-center relative overflow-hidden">
            {/* Confetti animation (CSS based) */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 100, x: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    y: -100,
                    x: (Math.random() - 0.5) * 100,
                  }}
                  transition={{
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                    ease: 'easeOut' as const,
                  }}
                  className={cn(
                    "absolute bottom-0 w-2 h-2 rounded-full",
                    i % 3 === 0 ? "bg-success" : i % 3 === 1 ? "bg-primary" : "bg-blue-400"
                  )}
                  style={{
                    left: `${10 + Math.random() * 80}%`,
                  }}
                />
              ))}
            </div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
              className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mb-6 relative"
            >
              <div className="absolute inset-0 rounded-full bg-success/20 animate-ping opacity-75" />
              <ShieldCheck className="w-10 h-10 text-success" />
            </motion.div>

            <h1 className="text-2xl font-semibold mb-2">Email Verified Successfully</h1>
            <p className="text-muted-foreground mb-8">
              Your email has been verified. You can now access your Sentinel account.
            </p>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full mb-4">
              <Link href="/dashboard" className="block">
                <Button className="w-full" size="lg">
                  Continue to Dashboard
                </Button>
              </Link>
            </motion.div>

            <p className="text-sm text-muted-foreground/70">
              Redirecting in {countdown} seconds...
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
