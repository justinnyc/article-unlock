'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Clock, TrendingUp, AlertTriangle } from 'lucide-react';

interface SiteIndicatorProps {
  domain: string;
  className?: string;
}

export function SiteIndicator({ domain, className }: SiteIndicatorProps) {
  const siteInfo: Record<string, {
    icon: string;
    difficulty: string;
    color: string;
    bgColor: string;
    tip: string;
    methods: string[];
    successRate: string;
  }> = {
    'nytimes.com': { 
      icon: '📰', 
      difficulty: 'Hard', 
      color: 'text-red-600',
      bgColor: 'bg-red-50 border-red-200',
      tip: 'NYT has advanced paywall - RemovePaywall and Archive.is work best',
      methods: ['RemovePaywall', 'Archive.is', 'Google Cache'],
      successRate: '85%'
    },
    'wsj.com': { 
      icon: '💼', 
      difficulty: 'Very Hard', 
      color: 'text-red-800',
      bgColor: 'bg-red-100 border-red-300',
      tip: 'WSJ is very difficult - Archive.is is most reliable',
      methods: ['Archive.is', 'RemovePaywall'],
      successRate: '70%'
    },
    'ft.com': {
      icon: '📊',
      difficulty: 'Very Hard',
      color: 'text-red-800',
      bgColor: 'bg-red-100 border-red-300',
      tip: 'Financial Times blocks most services - Archive.is recommended',
      methods: ['Archive.is', 'RemovePaywall'],
      successRate: '75%'
    },
    'medium.com': { 
      icon: '📝', 
      difficulty: 'Easy', 
      color: 'text-green-600',
      bgColor: 'bg-green-50 border-green-200',
      tip: 'Medium allows 3 free articles/month - incognito mode often works',
      methods: ['12ft.io', 'RemovePaywall', 'Incognito Mode'],
      successRate: '95%'
    },
    'bloomberg.com': { 
      icon: '📈', 
      difficulty: 'Hard', 
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 border-orange-200',
      tip: 'Bloomberg blocks many services - Archive.is recommended',
      methods: ['Archive.is', 'RemovePaywall'],
      successRate: '80%'
    },
    'theatlantic.com': { 
      icon: '🌊', 
      difficulty: 'Medium', 
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 border-blue-200',
      tip: 'The Atlantic has metered paywall - multiple methods work',
      methods: ['RemovePaywall', '12ft.io', 'Archive.is'],
      successRate: '90%'
    },
    'businessinsider.com': {
      icon: '💡',
      difficulty: 'Easy',
      color: 'text-green-600',
      bgColor: 'bg-green-50 border-green-200',
      tip: 'Business Insider works well with our specialized extractor',
      methods: ['Internal Extraction', 'RemovePaywall', '12ft.io'],
      successRate: '95%'
    },
    'washingtonpost.com': {
      icon: '🏛️',
      difficulty: 'Medium',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 border-yellow-200',
      tip: 'Washington Post has metered paywall - incognito mode often works',
      methods: ['RemovePaywall', '12ft.io', 'Incognito Mode'],
      successRate: '85%'
    },
    'economist.com': {
      icon: '🎩',
      difficulty: 'Hard',
      color: 'text-red-600',
      bgColor: 'bg-red-50 border-red-200',
      tip: 'The Economist has strict paywall - Archive.is most reliable',
      methods: ['Archive.is', 'RemovePaywall'],
      successRate: '75%'
    },
    'wired.com': {
      icon: '⚡',
      difficulty: 'Medium',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 border-blue-200',
      tip: 'Wired has metered paywall - multiple methods available',
      methods: ['RemovePaywall', '12ft.io', 'Archive.is'],
      successRate: '90%'
    }
  };
  
  const info = Object.entries(siteInfo).find(([key]) => 
    domain.includes(key)
  )?.[1];
  
  if (!info) return null;
  
  return (
    <Card className={`p-4 ${info.bgColor} ${className}`}>
      <div className="flex items-start gap-3">
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl shadow-sm">
          {info.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className={`${info.color} border-current`}>
              <Shield className="w-3 h-3 mr-1" />
              {info.difficulty}
            </Badge>
            <Badge variant="outline" className="text-green-600 border-green-300">
              <TrendingUp className="w-3 h-3 mr-1" />
              {info.successRate}
            </Badge>
          </div>
          
          <p className="text-sm text-gray-700 mb-3 leading-relaxed">
            {info.tip}
          </p>
          
          <div className="space-y-2">
            <div className="flex items-center gap-1 text-xs text-gray-600">
              <Clock className="w-3 h-3" />
              <span className="font-medium">Best methods:</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {info.methods.map((method, index) => (
                <Badge 
                  key={index} 
                  variant="secondary" 
                  className="text-xs px-2 py-1"
                >
                  {method}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

export function PaywallDifficultyBadge({ domain }: { domain: string }) {
  const difficulties: Record<string, { level: string; color: string; icon: React.ReactNode }> = {
    'nytimes.com': { level: 'Hard', color: 'text-red-600 bg-red-50', icon: <AlertTriangle className="w-3 h-3" /> },
    'wsj.com': { level: 'Very Hard', color: 'text-red-800 bg-red-100', icon: <AlertTriangle className="w-3 h-3" /> },
    'ft.com': { level: 'Very Hard', color: 'text-red-800 bg-red-100', icon: <AlertTriangle className="w-3 h-3" /> },
    'medium.com': { level: 'Easy', color: 'text-green-600 bg-green-50', icon: <Shield className="w-3 h-3" /> },
    'businessinsider.com': { level: 'Easy', color: 'text-green-600 bg-green-50', icon: <Shield className="w-3 h-3" /> },
    'theatlantic.com': { level: 'Medium', color: 'text-yellow-600 bg-yellow-50', icon: <Clock className="w-3 h-3" /> }
  };

  const difficulty = Object.entries(difficulties).find(([key]) => 
    domain.includes(key)
  )?.[1];

  if (!difficulty) return null;

  return (
    <Badge className={`${difficulty.color} border-current`}>
      {difficulty.icon}
      <span className="ml-1">{difficulty.level}</span>
    </Badge>
  );
}