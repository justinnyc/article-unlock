'use client';

import { Button } from '@/components/ui/button';
import { Moon, Sun, Monitor } from 'lucide-react';
import { useTheme } from '@/components/theme-provider';
import { cn } from '@/lib/utils';

interface ThemeToggleProps {
  variant?: 'button' | 'dropdown' | 'compact';
  className?: string;
  showLabel?: boolean;
  size?: 'sm' | 'default' | 'lg';
}

export function ThemeToggle({ 
  variant = 'button', 
  className,
  showLabel = false,
  size = 'default'
}: ThemeToggleProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();

  if (variant === 'dropdown') {
    return (
      <div className={cn('relative', className)}>
        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value as any)}
          className={cn(
            'bg-background border border-input rounded-md px-3 py-2 text-sm',
            'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
            'transition-colors cursor-pointer',
            size === 'sm' && 'px-2 py-1 text-xs',
            size === 'lg' && 'px-4 py-3 text-base'
          )}
          aria-label="Select theme"
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="system">System</option>
        </select>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <Button
        variant="ghost"
        size={size === 'sm' ? 'sm' : 'icon'}
        onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
        className={cn('relative overflow-hidden', className)}
        aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
        title={`Currently in ${resolvedTheme} mode. Click to switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode.`}
      >
        <Sun 
          className={cn(
            'h-4 w-4 transition-all duration-300 ease-in-out',
            resolvedTheme === 'dark' 
              ? 'rotate-90 scale-0' 
              : 'rotate-0 scale-100'
          )} 
        />
        <Moon 
          className={cn(
            'absolute h-4 w-4 transition-all duration-300 ease-in-out',
            resolvedTheme === 'dark' 
              ? 'rotate-0 scale-100' 
              : 'rotate-90 scale-0'
          )} 
        />
        <span className="sr-only">
          {resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        </span>
      </Button>
    );
  }

  // Full theme selection with all three options
  const themes: Array<{ value: Theme; label: string; icon: React.ComponentType<any> }> = [
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'dark', label: 'Dark', icon: Moon },
    { value: 'system', label: 'System', icon: Monitor },
  ];

  return (
    <div className={cn('flex items-center gap-1 p-1 bg-muted rounded-lg', className)} role="radiogroup" aria-label="Theme selection">
      {themes.map(({ value, label, icon: Icon }) => (
        <Button
          key={value}
          variant={theme === value ? 'default' : 'ghost'}
          size={size}
          onClick={() => setTheme(value)}
          className={cn(
            'relative transition-all duration-200',
            theme === value && 'shadow-sm',
            size === 'sm' && 'px-2 py-1',
            size === 'lg' && 'px-4 py-3'
          )}
          role="radio"
          aria-checked={theme === value}
          aria-label={`Set theme to ${label.toLowerCase()}`}
          title={`Set theme to ${label.toLowerCase()}${value === 'system' ? ' (follows your device settings)' : ''}`}
        >
          <Icon className={cn(
            'h-4 w-4 transition-all duration-200',
            showLabel && 'mr-2',
            size === 'sm' && 'h-3 w-3',
            size === 'lg' && 'h-5 w-5'
          )} />
          {showLabel && (
            <span className={cn(
              'text-sm font-medium',
              size === 'sm' && 'text-xs',
              size === 'lg' && 'text-base'
            )}>
              {label}
            </span>
          )}
          
          {/* Visual indicator for current selection */}
          {theme === value && (
            <span 
              className="absolute inset-0 rounded-md bg-primary/10 animate-pulse"
              aria-hidden="true"
            />
          )}
        </Button>
      ))}
    </div>
  );
}

// Simplified toggle for header/navbar use
export function SimpleThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      className={cn(
        'border-border hover:bg-accent hover:text-accent-foreground',
        'focus:ring-2 focus:ring-ring focus:ring-offset-2',
        'transition-all duration-200',
        className
      )}
      aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
      title={`Currently in ${resolvedTheme} mode. Click to toggle.`}
    >
      {resolvedTheme === 'dark' ? (
        <Sun className="h-4 w-4 transition-transform duration-300 rotate-0 scale-100" />
      ) : (
        <Moon className="h-4 w-4 transition-transform duration-300 rotate-0 scale-100" />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}