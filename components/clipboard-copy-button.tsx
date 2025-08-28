'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Copy, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ClipboardCopyButtonProps {
  text: string;
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | null;
  size?: "default" | "sm" | "lg" | "icon" | null;
  className?: string;
  label?: string;
  successLabel?: string;
  icon?: boolean;
}

export function ClipboardCopyButton({
  text,
  variant = "ghost",
  size = "sm",
  className = "",
  label = "Copy",
  successLabel = "Copied!",
  icon = true
}: ClipboardCopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy text:', error);
    }
  };

  return (
    <Button 
      variant={variant} 
      size={size} 
      className={cn(
        "text-blue-600 h-6 px-2",
        className
      )}
      onClick={handleCopy}
    >
      {copied ? (
        <>
          {icon && <Check className="h-3 w-3 mr-1" />}
          {successLabel}
        </>
      ) : (
        <>
          {icon && <Copy className="h-3 w-3 mr-1" />}
          {label}
        </>
      )}
    </Button>
  );
}