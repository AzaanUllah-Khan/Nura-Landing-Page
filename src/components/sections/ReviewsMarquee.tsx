import { Star } from 'lucide-react';

const marqueeReviews = [
  { id: 1, name: 'Sarah M.', rating: 5, text: 'Best Talbina I\'ve ever tried! Smooth and delicious.' },
  { id: 2, name: 'Ahmed K.', rating: 5, text: 'A staple in our household now. Kids love it!' },
  { id: 3, name: 'Fatima R.', rating: 5, text: 'Finally found authentic, quality Talbina.' },
  { id: 4, name: 'Omar H.', rating: 5, text: 'Great for digestion and energy. Highly recommend!' },
  { id: 5, name: 'Aisha B.', rating: 5, text: 'Premium quality you can taste. Worth every penny.' },
  { id: 6, name: 'Yusuf T.', rating: 5, text: 'Following the Sunnah never tasted this good!' },
  { id: 7, name: 'Maryam S.', rating: 5, text: 'My morning routine is incomplete without it.' },
  { id: 8, name: 'Ibrahim N.', rating: 5, text: 'Excellent packaging and fast delivery.' },
];

const ReviewBadge = ({ name, rating, text }: { name: string; rating: number; text: string }) => (
  <div className="flex-shrink-0 flex items-center gap-3 px-5 py-3 bg-card border border-border rounded-full">
    <div className="flex items-center gap-0.5">
      {Array.from({ length: rating }).map((_, i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" />
      ))}
    </div>
    <span className="text-sm text-foreground font-medium">{text}</span>
    <span className="text-xs text-muted-foreground">— {name}</span>
  </div>
);

export const ReviewsMarquee = () => {
  return (
    <section className="py-8 overflow-hidden border-y border-border bg-muted/30">
      <div className="relative">
        {/* Gradient masks */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
        
        {/* Marquee container */}
        <div className="flex gap-4 animate-marquee">
          {/* First set */}
          {marqueeReviews.map((review) => (
            <ReviewBadge key={review.id} {...review} />
          ))}
          {/* Duplicate set for seamless loop */}
          {marqueeReviews.map((review) => (
            <ReviewBadge key={`dup-${review.id}`} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
};
