import { Container } from '@/components/shared/Container';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { ProductCard } from '@/components/widgets/ProductCard';
import { bestSellingProducts } from '@/data/products';

export const BestSellersSection = () => {
  return (
    <section id="products" className="section-padding">
      <Container>
        <SectionTitle
          title="Best Selling Products"
          subtitle="Discover our most loved Talbina products, trusted by thousands of health-conscious customers."
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
};
