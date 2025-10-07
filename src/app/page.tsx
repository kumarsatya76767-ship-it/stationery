import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { products } from '@/lib/products';
import ProductCard from '@/components/product-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <section className="relative bg-primary/20 p-8 rounded-lg mb-12 flex flex-col md:flex-row items-center overflow-hidden">
        <div className="md:w-1/2 z-10">
          <h1 className="font-headline text-4xl md:text-6xl font-bold text-primary-foreground mb-4">
            Your Local Stationery Stop
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-6">
            All your office and school supply needs, right here in Sector 73.
          </p>
          <Button size="lg" variant="default" className="bg-accent text-accent-foreground hover:bg-accent/90">
            Shop Now
          </Button>
        </div>
        <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={500}
                height={300}
                data-ai-hint={heroImage.imageHint}
                className="rounded-lg shadow-2xl object-cover"
              />
            )}
        </div>
      </section>

      <section>
        <h2 className="font-headline text-3xl font-bold text-center mb-8">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
