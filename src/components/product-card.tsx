"use client";

import Image from 'next/image';
import { useState } from 'react';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingCart, Bike, Zap, Store } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import {
  RadioGroup,
  RadioGroupItem
} from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

interface ProductCardProps {
  product: Product;
}

type DeliveryOption = 'pickup' | 'standard' | 'urgent';

export default function ProductCard({ product }: ProductCardProps) {
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [deliveryOption, setDeliveryOption] = useState<DeliveryOption>('pickup');

  const handleOrderInitiation = () => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to place an order.",
        variant: "destructive",
      });
      router.push('/login');
      return;
    }
    setDialogOpen(true);
  };

  const handleOrderConfirm = () => {
    setDialogOpen(false);

    toast({
      title: "Getting your location...",
      description: "Please allow location access to proceed.",
    });

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        let deliveryCost = 0;
        let deliveryMethod = "Store Pickup";

        if (deliveryOption === 'standard') {
          if (product.price >= 399) {
            deliveryCost = 0;
            deliveryMethod = "Standard Delivery (Free)";
          } else {
            deliveryCost = 30;
            deliveryMethod = "Standard Delivery";
          }
        } else if (deliveryOption === 'urgent') {
          deliveryCost = 50;
          deliveryMethod = "Urgent Delivery";
        }
        const totalPrice = product.price + deliveryCost;

        const message = `New Order from Future Bright Stationery!
        
Product: ${product.name}
Price: ₹${product.price}
Delivery Method: ${deliveryMethod}
Delivery Charge: ₹${deliveryCost}
---------------------
Total Price: ₹${totalPrice}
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
        <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleOrderInitiation} className="bg-accent text-accent-foreground hover:bg-accent/90">
              <ShoppingCart className="mr-2 h-4 w-4" />
              Order Now
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Choose Delivery Option</DialogTitle>
              <DialogDescription>
                Select how you'd like to receive your order for "{product.name}".
              </DialogDescription>
            </DialogHeader>
            <RadioGroup defaultValue="pickup" className="space-y-4" onValueChange={(value: DeliveryOption) => setDeliveryOption(value)}>
              <Label htmlFor="pickup" className="flex items-center gap-4 border rounded-md p-4 has-[:checked]:bg-accent/20 has-[:checked]:border-accent cursor-pointer">
                <Store className="h-6 w-6 text-primary" />
                <div className="flex-grow">
                  <p className="font-semibold">Store Pickup</p>
                  <p className="text-sm text-muted-foreground">Free</p>
                </div>
                <RadioGroupItem value="pickup" id="pickup" />
              </Label>
               <Label htmlFor="standard" className="flex items-center gap-4 border rounded-md p-4 has-[:checked]:bg-accent/20 has-[:checked]:border-accent cursor-pointer">
                <Bike className="h-6 w-6 text-primary" />
                <div className="flex-grow">
                  <p className="font-semibold">Standard Delivery</p>
                  <p className="text-sm text-muted-foreground">
                    {product.price >= 399 ? 'Free (on orders over ₹399)' : '+ ₹30'}
                  </p>
                </div>
                <RadioGroupItem value="standard" id="standard" />
              </Label>
               <Label htmlFor="urgent" className="flex items-center gap-4 border rounded-md p-4 has-[:checked]:bg-accent/20 has-[:checked]:border-accent cursor-pointer">
                <Zap className="h-6 w-6 text-primary" />
                <div className="flex-grow">
                  <p className="font-semibold">Urgent Delivery</p>
                  <p className="text-sm text-muted-foreground">+ ₹50</p>
                </div>
                <RadioGroupItem value="urgent" id="urgent" />
              </Label>
            </RadioGroup>
            <Button onClick={handleOrderConfirm} className="w-full mt-4">Confirm Order</Button>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
