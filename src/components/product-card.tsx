"use client";

import Image from 'next/image';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingCart } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleOrder = () => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to place an order.",
        variant: "destructive",
      });
      router.push('/login');
      return;
    }

    toast({
      title: "Getting your location...",
      description: "Please allow location access to proceed.",
    });

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const message = `New Order from Future Bright Stationery!
        
Product: ${product.name}
Price: ₹${product.price}
Quantity: 1

Customer: ${user.name}
Email: ${user.email}

Location: https://www.google.com/maps?q=${latitude},${longitude}`;

        const whatsappUrl = `https://wa.me/919891106958?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
      },
      (error) => {
        console.error("Geolocation error:", error);
        toast({
          title: "Location Error",
          description: "Could not get your location. Please enable location services and try again.",
          variant: "destructive",
        });
      }
    );
  };

  return (
    <Card className="flex flex-col overflow-hidden h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="aspect-[4/3] relative">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            data-ai-hint={product.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="font-headline text-lg mb-2">{product.name}</CardTitle>
        <p className="text-sm text-muted-foreground">{product.description}</p>
      </CardContent>
      <CardFooter className="p-4 flex justify-between items-center">
        <p className="text-xl font-bold text-primary">
          ₹{product.price}
          {product.isService && <span className="text-sm font-normal">/unit</span>}
        </p>
        <Button onClick={handleOrder} className="bg-accent text-accent-foreground hover:bg-accent/90">
          <ShoppingCart className="mr-2 h-4 w-4" />
          Order Now
        </Button>
      </CardFooter>
    </Card>
  );
}
