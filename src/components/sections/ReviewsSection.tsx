import { Container } from '@/components/shared/Container';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { ReviewCard } from '@/components/widgets/ReviewCard';
import { reviews } from '@/data/products';

export const ReviewsSection = () => {
  return (
    <section id="reviews" className="section-padding">
      <Container>
        <SectionTitle
          title="What Our Customers Say"
          subtitle="Join thousands of satisfied customers who have made Talbina part of their daily routine."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review) => (
            <ReviewCard
              key={review.id}
              name={review.name}
              rating={review.rating}
              text={review.text}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};
