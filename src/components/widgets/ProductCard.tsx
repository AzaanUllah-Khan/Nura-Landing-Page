import { Star, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from './Badge';
import { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="group bg-card rounded-lg border border-border p-4 transition-all duration-200 hover:border-primary/50 hover:scale-[1.02]">
      <div className="relative aspect-square bg-muted rounded-md mb-4 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {product.badge && (
          <div className="absolute top-2 left-2">
            <Badge variant={product.badge === 'New' ? 'new' : product.badge === 'Premium' ? 'premium' : 'default'}>
              {product.badge}
            </Badge>
          </div>
        )}
      </div>
      
      <h3 className="font-display text-lg font-medium text-foreground mb-1">
        {product.name}
      </h3>
      
      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
        {product.benefit}
      </p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-foreground">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
        
        <Button size="sm" variant="outline" className="gap-1">
          <ShoppingCart className="h-4 w-4" />
          <span className="sr-only sm:not-sr-only">Add</span>
        </Button>
      </div>
    </div>
  );
};
