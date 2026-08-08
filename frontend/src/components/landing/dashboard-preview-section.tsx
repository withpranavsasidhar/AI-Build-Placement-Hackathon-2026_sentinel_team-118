'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Search, Bell, Menu, Circle, ArrowUpRight } from 'lucide-react';

export function DashboardPreviewSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="dashboard" className="py-24 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-overline mb-4 text-primary">PRODUCT PREVIEW</p>
          <h2 className="text-3xl md:text-5xl font-semibold mb-6 text-foreground">See Sentinel in Action</h2>
          <p className="text-lg text-muted-foreground">
            A glimpse into the investigator&apos;s command center
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.95, y: 40 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative max-w-6xl mx-auto w-full md:w-[90%]"
        >
          {/* Floating Badges */}
          <div className="absolute -top-6 -left-2 md:-left-6 glass px-4 py-2 rounded-full border shadow-sm z-20 flex items-center gap-2 animate-bounce bg-background/80 text-foreground" style={{ animationDuration: '3s' }}>
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-xs font-medium">AI-Powered Analytics</span>
          </div>
          
          <div className="absolute -top-8 -right-2 md:-right-4 glass px-4 py-2 rounded-full border shadow-sm z-20 flex items-center gap-2 animate-bounce bg-background/80 text-foreground" style={{ animationDuration: '4s', animationDelay: '1s' }}>
            <div className="w-2 h-2 rounded-full bg-chart-2" />
            <span className="text-xs font-medium">Real-time Monitoring</span>
          </div>
          
          <div className="absolute -bottom-6 -left-2 md:-left-4 glass px-4 py-2 rounded-full border shadow-sm z-20 flex items-center gap-2 animate-bounce bg-background/80 text-foreground" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}>
            <div className="w-2 h-2 rounded-full bg-chart-3" />
            <span className="text-xs font-medium">Evidence Dashboard</span>
          </div>

          <div 
            className="rounded-xl overflow-hidden border shadow-2xl glass gradient-border bg-background/90 backdrop-blur-md"
            style={{ 
              transform: 'perspective(1200px) rotateX(2deg)',
              transformOrigin: 'top center'
            }}
          >
            {/* Fake Browser Chrome */}
            <div className="h-12 border-b bg-muted/30 flex items-center px-4 gap-4">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-destructive/80" />
                <div className="w-3 h-3 rounded-full bg-chart-4/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex-1 max-w-md mx-auto bg-background/80 rounded-md h-7 flex items-center justify-center border text-xs text-muted-foreground font-mono">
                app.sentinel.ai/dashboard
              </div>
            </div>

            {/* Mockup Interior */}
            <div className="p-4 md:p-8 space-y-6">
              {/* Header */}
              <div className="flex justify-between items-center pb-4 border-b border-border/50">
                <div className="flex items-center gap-4 text-foreground">
                  <Menu className="w-5 h-5 text-muted-foreground" />
                  <div className="font-semibold text-lg">Dashboard</div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden sm:flex items-center bg-background border rounded-full px-3 py-1 gap-2">
                    <Search className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Search cases...</span>
                  </div>
                  <Bell className="w-4 h-4 text-muted-foreground" />
                  <div className="w-8 h-8 rounded-full bg-primary/20" />
                </div>
              </div>

              {/* Top Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "Active Cases", val: "847", color: "bg-primary" },
                  { label: "Trust Score", val: "94.2", color: "bg-chart-2" },
                  { label: "Fraud Detected", val: "23", color: "bg-destructive" },
                  { label: "Reviews Analyzed", val: "12.4K", color: "bg-chart-4" }
                ].map((stat, i) => (
                  <div key={i} className="bg-background/80 border rounded-xl p-4 flex flex-col gap-2">
                    <div className="text-xs text-muted-foreground flex items-center gap-2">
                      <div className={cn("w-2 h-2 rounded-full", stat.color)} />
                      {stat.label}
                    </div>
                    <div className="text-2xl font-semibold text-foreground">{stat.val}</div>
                  </div>
                ))}
              </div>

              {/* Middle Panels */}
              <div className="grid md:grid-cols-5 gap-6">
                {/* Left: Fake Chart */}
                <div className="md:col-span-3 bg-background/80 border rounded-xl p-5 h-64 flex flex-col">
                  <div className="text-sm font-medium mb-4 text-foreground">Risk Trends</div>
                  <div className="flex-1 flex items-end justify-between gap-2 px-2 pb-2">
                    {[40, 25, 60, 30, 75, 45, 90, 50, 65, 35, 80, 55].map((h, i) => (
                      <div key={i} className="w-full bg-primary/10 rounded-t-sm hover:bg-primary/20 transition-colors relative group">
                        <div 
                          className="absolute bottom-0 w-full bg-primary/80 rounded-t-sm transition-all" 
                          style={{ height: `${h}%` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Fake Investigation List */}
                <div className="md:col-span-2 bg-background/80 border rounded-xl p-5 h-64 overflow-hidden flex flex-col">
                  <div className="text-sm font-medium mb-4 flex justify-between items-center text-foreground">
                    Priority Queue
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="space-y-3 flex-1 overflow-hidden">
                    {[
                      { id: "CASE-092", risk: "High", color: "text-destructive" },
                      { id: "CASE-091", risk: "Med", color: "text-chart-2" },
                      { id: "CASE-090", risk: "Low", color: "text-green-500" }
                    ].map((row, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-transparent hover:border-border transition-colors">
                        <div className="flex items-center gap-3">
                          <Circle className={cn("w-3 h-3 fill-current", row.color)} />
                          <div>
                            <div className="text-sm font-medium text-foreground">{row.id}</div>
                            <div className="text-xs text-muted-foreground">Identity Verification</div>
                          </div>
                        </div>
                        <div className="text-xs font-mono bg-background border px-2 py-1 rounded text-foreground">{row.risk}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Activity Feed */}
              <div className="bg-background/80 border rounded-xl p-5">
                 <div className="text-sm font-medium mb-4 text-foreground">Recent Intelligence Activity</div>
                 <div className="space-y-4">
                   {[
                     "Automated block applied to 45 IPs in subnet 192.168.x.x due to velocity mismatch.",
                     "Trust Intelligence Engine flagged user account #98421 for manual review.",
                     "New anomaly detection model V3.2 deployed to production seamlessly."
                   ].map((text, i) => (
                     <div key={i} className="flex gap-4 items-start">
                       <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-chart-4 shrink-0" />
                       <div className="text-sm text-muted-foreground">{text}</div>
                     </div>
                   ))}
                 </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
