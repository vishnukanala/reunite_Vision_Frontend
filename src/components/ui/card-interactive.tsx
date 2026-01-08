import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface InteractiveCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  glowEffect?: boolean;
}

export const InteractiveCard = ({ 
  children, 
  className, 
  onClick, 
  glowEffect = false 
}: InteractiveCardProps) => {
  return (
    <div 
      className={cn(
        "bg-gradient-card border border-border rounded-lg p-6 card-hover cursor-pointer professional-border",
        glowEffect && "interactive-glow",
        onClick && "interactive-scale",
        className
      )}
      onClick={onClick}
    >
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};