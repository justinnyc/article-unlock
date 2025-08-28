'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X, ExternalLink, Star, Clock, Shield, TrendingUp, CheckCircle, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface Service {
  name: string;
  url: string;
  requiresCaptcha: boolean;
  successRate: string;
  description: string;
  icon: string;
  priority: number;
  recommended: boolean;
}

interface SmartServiceSelectorProps {
  services: Service[];
  url: string;
  onServiceSelect: (service: Service) => void;
  onClose: () => void;
  recommendedService?: Service;
  domainRecommendations?: Record<string, string>;
}

export function SmartServiceSelector({ 
  services, 
  url, 
  onServiceSelect, 
  onClose,
  recommendedService,
  domainRecommendations 
}: SmartServiceSelectorProps) {
  const [attempting, setAttempting] = useState<string | null>(null);
  const [autoTryComplete, setAutoTryComplete] = useState(false);
  const domain = new URL(url).hostname;

  // Auto-try the best service after a short delay
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!autoTryComplete && services.length > 0) {
        handleQuickAccess();
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [services, autoTryComplete]);

  const handleQuickAccess = () => {
    const bestService = services[0]; // First service is prioritized
    setAttempting(bestService.name);
    setAutoTryComplete(true);
    
    // Open the service
    window.open(bestService.url, '_blank');
    
    // Show success message
    toast.success(`Opening ${bestService.name}...`);
    
    // Call the selection handler
    onServiceSelect(bestService);
  };

  const handleServiceClick = (service: Service) => {
    setAttempting(service.name);
    
    // Track the attempt
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'service_attempt', {
        'event_category': 'engagement',
        'event_label': service.name,
        'custom_parameter_1': url
      });
    }
    
    // Open service and handle selection
    window.open(service.url, '_blank');
    onServiceSelect(service);
  };

  const getSuccessRateColor = (rate: string) => {
    switch (rate) {
      case 'high': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getSuccessRateIcon = (rate: string) => {
    switch (rate) {
      case 'high': return <CheckCircle className="w-3 h-3" />;
      case 'medium': return <Clock className="w-3 h-3" />;
      case 'low': return <AlertCircle className="w-3 h-3" />;
      default: return <Clock className="w-3 h-3" />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Choose Your Access Method</h2>
              <p className="text-gray-600 mt-1">We automatically find the fastest, easiest way for you</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Quick Access - Auto-recommended */}
          {!autoTryComplete && services.length > 0 && (
            <div className="mb-6">
              <Card className="p-4 bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-2xl">{services[0].icon}</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-green-800">Quick Access (Auto-Opening)</h3>
                      <p className="text-sm text-green-700">
                        via {services[0].name} - {services[0].description}
                      </p>
                      <div className="flex items-center mt-1">
                        <Badge className={cn("text-xs", getSuccessRateColor(services[0].successRate))}>
                          {getSuccessRateIcon(services[0].successRate)}
                          <span className="ml-1">{services[0].successRate} success rate</span>
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="animate-spin w-6 h-6 border-2 border-green-500 border-t-transparent rounded-full"></div>
                    <p className="text-xs text-green-600 mt-1">Opening...</p>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Domain-specific recommendation */}
          {domainRecommendations && domainRecommendations[domain] && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center">
                <TrendingUp className="w-5 h-5 text-blue-600 mr-2" />
                <div>
                  <p className="font-medium text-blue-900">Recommended for {domain}</p>
                  <p className="text-sm text-blue-700">
                    {domainRecommendations[domain]} works best for this site based on community data
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Alternative Options */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">All Available Options</h3>
              <p className="text-sm text-gray-500">If the auto-option doesn't work, try these:</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {services.map((service, index) => {
                const isAttempting = attempting === service.name;
                const isRecommended = service.recommended || service.name === recommendedService?.name;
                
                return (
                  <button
                    key={index}
                    onClick={() => handleServiceClick(service)}
                    disabled={isAttempting}
                    className={cn(
                      "p-4 border-2 rounded-lg text-left transition-all duration-200 hover:shadow-md",
                      isRecommended 
                        ? "border-green-300 bg-green-50 hover:bg-green-100" 
                        : "border-gray-200 hover:border-blue-300 hover:bg-blue-50",
                      isAttempting && "opacity-50 cursor-not-allowed"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <span className="text-2xl mr-3">{service.icon}</span>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className={cn(
                              "font-bold text-sm",
                              isRecommended ? "text-green-700" : "text-gray-900"
                            )}>
                              {service.name}
                            </h4>
                            {isRecommended && (
                              <Badge className="text-xs bg-green-200 text-green-800">
                                <Star className="w-3 h-3 mr-1" />
                                Top Choice
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-gray-600 mt-1">{service.description}</p>
                          
                          {/* Service features */}
                          <div className="flex items-center mt-2 space-x-3">
                            <Badge className={cn("text-xs", getSuccessRateColor(service.successRate))}>
                              {getSuccessRateIcon(service.successRate)}
                              <span className="ml-1">{service.successRate}</span>
                            </Badge>
                            
                            <div className="flex items-center text-xs text-gray-500">
                              <Clock className="w-3 h-3 mr-1" />
                              {service.requiresCaptcha ? '10-30 sec' : 'Instant'}
                            </div>
                            
                            <div className="flex items-center text-xs text-gray-500">
                              <Shield className="w-3 h-3 mr-1" />
                              {service.requiresCaptcha ? 'Security check' : 'No checks'}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-center">
                        {isAttempting ? (
                          <div className="animate-spin w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full"></div>
                        ) : (
                          <ExternalLink className={cn(
                            "w-4 h-4",
                            isRecommended ? "text-green-500" : "text-gray-400"
                          )} />
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Instructions for CAPTCHA services */}
          <div className="mt-6 p-4 bg-orange-50 border border-orange-200 rounded-lg">
            <h4 className="font-semibold text-orange-900 mb-2">If you see a security check:</h4>
            <ol className="list-decimal list-inside space-y-1 text-sm text-orange-800">
              <li>Click "I'm not a robot" when prompted</li>
              <li>Complete any image challenge if asked</li>
              <li>Your article will appear immediately after</li>
            </ol>
            <p className="text-xs text-orange-700 mt-2">
              💡 This helps prevent abuse and keeps the service free for everyone
            </p>
          </div>

          {/* Success tracking */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500">
              💡 We learn which services work best for different sites and prioritize them for you
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}