'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Mail, AlertTriangle, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function AccountLockedPage() {
  const [timeLeft, setTimeLeft] = useState(30 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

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
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-warning/5 rounded-full blur-3xl" 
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
          className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-destructive/5 rounded-full blur-3xl" 
        />
      </div>

      <div className="z-10 w-full max-w-md p-6">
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

          <div className="sentinel-card p-8 w-full rounded-xl border border-warning/20 bg-background/50 backdrop-blur-xl shadow-xl flex flex-col items-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-warning/40 via-warning to-warning/40" />

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
              className="w-20 h-20 bg-warning/10 text-warning rounded-full flex items-center justify-center mb-6"
            >
              <ShieldAlert className="w-10 h-10" />
            </motion.div>

            <h1 className="text-2xl font-semibold mb-2 text-foreground">Account Temporarily Locked</h1>
            <p className="text-muted-foreground mb-6 text-sm">
              Your account has been temporarily locked due to multiple failed login attempts. This is to protect your account security.
            </p>

            <div className="w-full bg-muted/30 border border-border/50 rounded-lg p-4 mb-6 text-left">
              <div className="flex items-center gap-2 mb-3 text-sm font-medium">
                <AlertTriangle className="w-4 h-4 text-warning" />
                <span>What you can do:</span>
              </div>
              <ul className="text-sm text-muted-foreground space-y-2 list-disc list-inside">
                <li>Wait 30 minutes and try again</li>
                <li>Contact your administrator to unlock your account</li>
                <li>Reset your password if you've forgotten it</li>
              </ul>
            </div>

            <div className="bg-warning/5 border border-warning/20 rounded-full px-4 py-2 mb-6 flex items-center gap-2">
              <Lock className="w-4 h-4 text-warning" />
              <span className="text-sm font-medium text-warning">Account will unlock in: {timeString}</span>
            </div>

            <div className="w-full space-y-3">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button className="w-full" size="lg">
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Administrator
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link href="/forgot-password" className="block">
                  <Button className="w-full" variant="outline" size="lg">
                    Reset Password
                  </Button>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link href="/login" className="block">
                  <Button className="w-full" variant="ghost" size="lg">
                    Try Again Later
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
