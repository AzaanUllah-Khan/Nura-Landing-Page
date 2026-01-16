import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/shared/Container';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { collections } from '@/data/products';

export const CollectionsSection = () => {
  return (
    <section id="collections" className="section-padding">
      <Container>
        <SectionTitle
          title="Shop by Collection"
          subtitle="Find the perfect Talbina blend for your wellness journey."
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {collections.map((collection) => (
            <a
              key={collection.id}
              href="#"
              className="group relative bg-card border border-border rounded-lg overflow-hidden transition-all duration-200 hover:border-primary/50 hover:scale-[1.02]"
            >
              <div className="aspect-[4/3] bg-muted">
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold text-foreground mb-1 flex items-center justify-between">
                  {collection.title}
                  <ArrowRight className="h-4 w-4 text-primary opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
                </h3>
                <p className="text-sm text-muted-foreground">
                  {collection.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
};
