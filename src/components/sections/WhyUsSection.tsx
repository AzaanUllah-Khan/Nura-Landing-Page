import { Truck, Heart, Package, Clock, Headphones, ThumbsUp } from 'lucide-react';
import { Container } from '@/components/shared/Container';
import { SectionTitle } from '@/components/shared/SectionTitle';

const reasons = [
  {
    icon: Heart,
    title: 'Trusted Sourcing',
    description: 'We source only the finest organic barley from trusted farmers.',
  },
  {
    icon: Package,
    title: 'Traditional Recipe',
    description: 'Authentic preparation methods passed down through generations.',
  },
  {
    icon: ThumbsUp,
    title: 'Quality Packaging',
    description: 'Freshness sealed in eco-friendly, premium packaging.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Quick and reliable shipping to your doorstep.',
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    description: 'Dedicated team ready to assist you anytime.',
  },
  {
    icon: Clock,
    title: 'Satisfaction Guaranteed',
    description: '30-day money-back guarantee on all products.',
  },
];

export const WhyUsSection = () => {
  return (
    <section id="about" className="section-padding bg-muted/30">
      <Container>
        <SectionTitle
          title="Why Shop With Us"
          subtitle="We're committed to bringing you the purest, most authentic Talbina experience."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="flex items-start gap-4 p-6 bg-card border border-border rounded-lg transition-all duration-200 hover:border-primary/30"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <reason.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">
                  {reason.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
