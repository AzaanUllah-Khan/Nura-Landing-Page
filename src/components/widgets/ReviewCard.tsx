import { Star } from 'lucide-react';

interface ReviewCardProps {
  name: string;
  rating: number;
  text: string;
}

export const ReviewCard = ({ name, rating, text }: ReviewCardProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 transition-all duration-200 hover:border-primary/30">
      <div className="flex items-center gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < rating ? 'fill-grain-gold text-grain-gold' : 'text-muted'
            }`}
          />
        ))}
      </div>
      
      <p className="text-foreground mb-4 leading-relaxed">
        "{text}"
      </p>
      
      <p className="text-sm font-medium text-muted-foreground">
        — {name}
      </p>
    </div>
  );
};
