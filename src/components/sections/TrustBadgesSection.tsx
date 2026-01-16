import { Leaf, Shield, Award, FlaskConical } from 'lucide-react';
import { Container } from '@/components/shared/Container';

const badges = [
  {
    icon: Leaf,
    title: '100% Natural',
    description: 'Pure organic ingredients',
  },
  {
    icon: Shield,
    title: 'No Preservatives',
    description: 'Clean and wholesome',
  },
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'Finest barley grains',
  },
  {
    icon: FlaskConical,
    title: 'Lab Tested',
    description: 'Quality assured',
  },
];

export const TrustBadgesSection = () => {
  return (
    <section className="py-12 bg-card border-y border-border">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {badges.map((badge, index) => (
            <div
              key={badge.title}
              className="flex items-center gap-4 justify-center md:justify-start"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <badge.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-sm md:text-base">
                  {badge.title}
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground">
                  {badge.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
