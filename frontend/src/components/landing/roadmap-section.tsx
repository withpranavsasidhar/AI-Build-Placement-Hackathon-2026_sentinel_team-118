'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { cn } from '@/lib/utils'
import { CheckCircle2 } from 'lucide-react'

const milestones = [
  {
    quarter: "Q3 2026",
    title: "Foundation",
    items: ["Core Platform Launch", "6 Intelligence Modules", "Investigation Workspace", "Evidence Dashboard"],
    status: "current"
  },
  {
    quarter: "Q4 2026",
    title: "Intelligence",
    items: ["Advanced ML Models", "Real-time Streaming", "API Marketplace", "Custom Rules Engine"],
    status: "upcoming"
  },
  {
    quarter: "Q1 2027",
    title: "Scale",
    items: ["Multi-tenant Architecture", "Enterprise SSO", "Compliance Suite", "Global Deployment"],
    status: "planned"
  },
  {
    quarter: "Q2 2027",
    title: "Vision",
    items: ["Predictive Intelligence", "Autonomous Trust Agents", "Industry Benchmarks", "Partner Ecosystem"],
    status: "planned"
  }
]

export function RoadmapSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="roadmap" className="py-24 sm:py-32 relative overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center mb-16">
          <p className="text-overline">ROADMAP</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            The Road Ahead
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Our vision for the future of Trust Intelligence
          </p>
        </div>

        <div ref={ref} className="relative mt-16">
          {/* Connecting line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-border md:left-1/2 md:-ml-px md:top-8 md:bottom-auto md:h-px md:w-full md:left-0"></div>

          <div className="grid gap-12 md:grid-cols-4 md:gap-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.quarter}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative pl-10 md:pl-0"
              >
                {/* Dot */}
                <div className={cn(
                  "absolute left-0 w-8 h-8 -ml-4 rounded-full flex items-center justify-center md:left-1/2 md:top-0 md:-ml-4 md:-mt-4",
                  milestone.status === 'current' ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                )}>
                  <div className={cn(
                    "w-3 h-3 rounded-full",
                    milestone.status === 'current' ? "bg-primary shadow-[0_0_10px_rgba(var(--primary),0.8)]" : "bg-muted-foreground/40"
                  )} />
                </div>

                <div className={cn(
                  "sentinel-card-glass p-6 md:mt-12 h-full",
                  milestone.status === 'current' && "ring-1 ring-primary/50 shadow-[0_0_30px_rgba(var(--primary),0.15)] relative overflow-hidden"
                )}>
                  {milestone.status === 'current' && (
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
                  )}
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">{milestone.quarter}</span>
                      {milestone.status === 'current' && (
                        <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary border border-primary/20">
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-6">{milestone.title}</h3>
                    <ul className="space-y-3">
                      {milestone.items.map((item, i) => (
                        <li key={i} className="flex items-start">
                          <CheckCircle2 className={cn(
                            "h-5 w-5 mr-3 flex-shrink-0",
                            milestone.status === 'current' ? "text-primary" : "text-muted-foreground/50"
                          )} />
                          <span className="text-sm text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
