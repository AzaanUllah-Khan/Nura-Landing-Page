import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'new' | 'sale' | 'premium';
  className?: string;
}

export const Badge = ({ children, variant = 'default', className }: BadgeProps) => {
  const variants = {
    default: 'bg-primary/10 text-primary',
    new: 'bg-grain-gold/20 text-earth-brown',
    sale: 'bg-destructive/10 text-destructive',
    premium: 'bg-secondary/10 text-secondary',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
