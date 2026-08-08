'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, X, Calendar, Store, AlertTriangle, User, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function AnalyticsFilters() {
  const [dateRange, setDateRange] = useState('30d');
  const [marketplace, setMarketplace] = useState('all');
  const [riskLevel, setRiskLevel] = useState('all');
  const [category, setCategory] = useState('all');

  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm p-4">
      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Filters</span>
        </div>

        <div className="flex-1 grid grid-cols-2 md:grid-cols-5 gap-3">
          <Select value={dateRange} onValueChange={(value) => setDateRange(value || '30d')}>
            <SelectTrigger className="h-9">
              <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
              <SelectValue placeholder="Date Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>

          <Select value={marketplace} onValueChange={(value) => setMarketplace(value || 'all')}>
            <SelectTrigger className="h-9">
              <Store className="h-4 w-4 mr-2 text-muted-foreground" />
              <SelectValue placeholder="Marketplace" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Marketplaces</SelectItem>
              <SelectItem value="flipkart">Flipkart</SelectItem>
              <SelectItem value="amazon">Amazon</SelectItem>
              <SelectItem value="myntra">Myntra</SelectItem>
            </SelectContent>
          </Select>

          <Select value={riskLevel} onValueChange={(value) => setRiskLevel(value || 'all')}>
            <SelectTrigger className="h-9">
              <AlertTriangle className="h-4 w-4 mr-2 text-muted-foreground" />
              <SelectValue placeholder="Risk Level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>

          <Select value={category} onValueChange={(value) => setCategory(value || 'all')}>
            <SelectTrigger className="h-9">
              <User className="h-4 w-4 mr-2 text-muted-foreground" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="electronics">Electronics</SelectItem>
              <SelectItem value="fashion">Fashion</SelectItem>
              <SelectItem value="home">Home</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex gap-2">
            <Button size="sm" className="flex-1">
              <CheckCircle className="h-4 w-4 mr-2" />
              Apply
            </Button>
            <Button variant="outline" size="sm">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
