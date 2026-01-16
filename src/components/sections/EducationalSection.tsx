import { Check } from 'lucide-react';
import { Container } from '@/components/shared/Container';

const benefits = [
  'Supports healthy digestion',
  'Provides natural sustained energy',
  'A cherished Sunnah food',
  'Rich in fiber and nutrients',
  'Gentle on the stomach',
  'Promotes heart health',
];

export const EducationalSection = () => {
  return (
    <section className="section-padding bg-secondary/5">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-6">
              Why Talbina?
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Talbina is a traditional barley-based porridge mentioned in authentic hadith as a 
              remedy for sorrow and illness. This ancient superfood has been cherished for 
              centuries for its remarkable health benefits and soothing properties.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Made from ground barley, Talbina is easy to digest and provides a gentle, 
              nourishing meal that supports overall wellness. It's perfect for breakfast, 
              as a light snack, or whenever you need wholesome comfort.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-wheat/50 to-muted rounded-2xl flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-24 h-24 mx-auto mb-6 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="font-display text-4xl font-bold text-primary">ط</span>
                </div>
                <p className="font-display text-2xl font-semibold text-foreground mb-2">
                  Sunnah Superfood
                </p>
                <p className="text-muted-foreground">
                  Nourishment for body and soul
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
