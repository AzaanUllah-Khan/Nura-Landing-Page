import { useState } from 'react';
import { Container } from '@/components/shared/Container';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { ProductCard } from '@/components/widgets/ProductCard';
import { organicProducts, flavoredProducts, wellnessProducts } from '@/data/products';
import { cn } from '@/lib/utils';

const categories = [
  { id: 'organic', label: 'Organic Talbina', products: organicProducts },
  { id: 'flavored', label: 'Flavored Talbina', products: flavoredProducts },
  { id: 'wellness', label: 'Wellness Mix', products: wellnessProducts },
];

export const NewArrivalsSection = () => {
  const [activeCategory, setActiveCategory] = useState('organic');
  
  const activeProducts = categories.find(c => c.id === activeCategory)?.products || [];

  return (
    <section id="new-arrivals" className="section-padding bg-muted/30">
      <Container>
        <SectionTitle
          title="New Arrivals"
          subtitle="Explore our latest additions crafted with love and the finest ingredients."
        />
        
        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                'px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200',
                activeCategory === category.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/50'
              )}
            >
              {category.label}
            </button>
          ))}
        </div>
        
        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
};
