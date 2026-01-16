import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/shared/Container';

export const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-24 pb-16">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-primary/30 rounded-full text-sm font-medium text-primary bg-primary/5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span>Ancient Wisdom, Modern Wellness</span>
          </div>
          
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-[1.1] tracking-tight">
            Nourish Your Body with
            <span className="text-primary block mt-1">Pure Talbina</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Discover the Sunnah superfood that has nourished generations. Premium 
            barley porridge crafted for your health, energy, and digestive wellness.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button variant="hero" size="xl" className="group">
              Shop Now
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="hero-outline" size="xl">
              Explore Benefits
            </Button>
          </div>
          
          <div className="flex items-center justify-center gap-8 sm:gap-12 pt-8">
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-foreground">10K+</p>
              <p className="text-sm text-muted-foreground">Happy Customers</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-foreground">100%</p>
              <p className="text-sm text-muted-foreground">Natural</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-foreground">4.9★</p>
              <p className="text-sm text-muted-foreground">Rating</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
