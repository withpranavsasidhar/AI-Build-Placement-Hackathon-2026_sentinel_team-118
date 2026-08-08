'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock, Eye, EyeOff, Loader2, Check, X, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [error, setError] = useState('');

  // Password Requirements
  const reqs = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password)
  };

  const strengthScore = Object.values(reqs).filter(Boolean).length;
  
  let strengthLabel = 'Weak';
  let strengthColor = 'bg-destructive/20';
  let strengthColorFilled = 'bg-destructive';
  
  if (strengthScore >= 5) {
    strengthLabel = 'Strong';
    strengthColor = 'bg-success/20';
    strengthColorFilled = 'bg-success';
  } else if (strengthScore >= 4) {
    strengthLabel = 'Good';
    strengthColor = 'bg-primary/20';
    strengthColorFilled = 'bg-primary';
  } else if (strengthScore >= 3) {
    strengthLabel = 'Fair';
    strengthColor = 'bg-warning/20';
    strengthColorFilled = 'bg-warning';
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (strengthScore < 5) {
      setError('Please meet all password requirements');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setIsSuccess(true);
    }, 1500);
  };

  useEffect(() => {
    if (isSuccess) {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            router.push('/login');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isSuccess, router]);

  const Requirement = ({ met, text }: { met: boolean; text: string }) => (
    <div className={cn("flex items-center text-sm transition-colors", met ? "text-success" : "text-muted-foreground")}>
      {met ? <Check className="mr-2 h-4 w-4" /> : <X className="mr-2 h-4 w-4 opacity-50" />}
      <span>{text}</span>
    </div>
  );

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center p-6">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-background">
        <motion.div 
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[10%] left-[20%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[120px] dark:bg-primary/10" 
        />
        <motion.div 
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.04, 0.08, 0.04],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-[10%] right-[20%] w-[40%] h-[40%] rounded-full bg-blue-500/5 blur-[100px] dark:bg-blue-600/10" 
        />
      </div>

      <div className="w-full max-w-md z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex justify-center"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20">
            <Shield className="h-7 w-7 text-primary" />
          </div>
        </motion.div>

        <div className="sentinel-card-elevated bg-card rounded-2xl border shadow-lg overflow-hidden">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.div
                key="form-state"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3, ease: 'easeOut' as const }}
                className="p-8"
              >
                <div className="text-center mb-6">
                  <h1 className="text-2xl font-bold tracking-tight mb-2">Create new password</h1>
                  <p className="text-muted-foreground text-sm">
                    Your new password must be different from your previous password.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="new-password">New Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                        <Input
                          id="new-password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          className="pl-10 pr-10"
                          value={password}
                          onChange={(e) => {
                            setPassword(e.target.value);
                            if (error) setError('');
                          }}
                          disabled={loading}
                        />
                        <motion.button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground focus:outline-none transition-colors"
                        >
                          {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </motion.button>
                      </div>

                      {/* Password Strength Indicator */}
                      {password.length > 0 && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="pt-2"
                        >
                          <div className="flex justify-between items-center mb-1.5">
                            <span className="text-xs font-medium text-muted-foreground">Password strength</span>
                            <span className={cn("text-xs font-bold", 
                              strengthScore >= 5 ? "text-success" : 
                              strengthScore >= 4 ? "text-primary" : 
                              strengthScore >= 3 ? "text-warning" : "text-destructive"
                            )}>
                              {strengthLabel}
                            </span>
                          </div>
                          <div className={cn("h-1.5 w-full rounded-full overflow-hidden", strengthColor)}>
                            <div 
                              className={cn("h-full transition-all duration-300 ease-out", strengthColorFilled)}
                              style={{ width: `${(strengthScore / 5) * 100}%` }}
                            />
                          </div>
                        </motion.div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">Confirm Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                        <Input
                          id="confirm-password"
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          className={cn("pl-10 pr-10", error && "border-destructive focus-visible:ring-destructive")}
                          value={confirmPassword}
                          onChange={(e) => {
                            setConfirmPassword(e.target.value);
                            if (error) setError('');
                          }}
                          disabled={loading}
                        />
                        <motion.button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground focus:outline-none transition-colors"
                        >
                          {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </motion.button>
                      </div>
                      {error && (
                        <motion.p 
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-sm font-medium text-destructive mt-1"
                        >
                          {error}
                        </motion.p>
                      )}
                    </div>
                  </div>

                  {/* Requirements Checklist */}
                  <div className="bg-muted/50 rounded-lg p-4 space-y-2 border">
                    <p className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wider">Password Requirements</p>
                    <Requirement met={reqs.length} text="At least 8 characters" />
                    <Requirement met={reqs.upper} text="One uppercase letter" />
                    <Requirement met={reqs.lower} text="One lowercase letter" />
                    <Requirement met={reqs.number} text="One number" />
                    <Requirement met={reqs.special} text="One special character" />
                  </div>

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button type="submit" className="w-full h-11" disabled={loading}>
                      {loading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Resetting Password...
                        </>
                      ) : (
                        'Reset Password'
                      )}
                    </Button>
                  </motion.div>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success-state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: 'easeOut' as const }}
                className="p-8 text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10 mb-6">
                  <ShieldCheck className="h-8 w-8 text-success" />
                </div>
                
                <h2 className="text-2xl font-bold tracking-tight mb-3">Password reset successful</h2>
                <p className="text-muted-foreground text-sm mb-6">
                  Your password has been changed successfully. You can now use your new password to sign in.
                </p>

                <div className="inline-flex items-center justify-center rounded-full bg-muted px-4 py-2 text-sm font-medium">
                  <Loader2 className="mr-2 h-4 w-4 animate-spin text-muted-foreground" />
                  Redirecting to login in {countdown}...
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
