import { Product } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImageUrl = (id: string, hint: string): { url: string, hint: string } => {
  const image = PlaceHolderImages.find(p => p.id === id);
  return image ? { url: image.imageUrl, hint: image.imageHint } : { url: 'https://placehold.co/400x300', hint };
}

export const products: Product[] = [
  {
    id: 'prod_001',
    name: 'Classic Notebook',
    description: 'A5 spiral-bound notebook with 120 pages.',
    price: 150,
    image: getImageUrl('notebook', 'notebook').url,
    imageHint: getImageUrl('notebook', 'notebook').hint
  },
  {
    id: 'prod_002',
    name: 'Colorful Gel Pens',
    description: 'Pack of 10 vibrant gel pens for smooth writing.',
    price: 250,
    image: getImageUrl('gel-pens', 'colored pens').url,
    imageHint: getImageUrl('gel-pens', 'colored pens').hint
  },
  {
    id: 'prod_003',
    name: 'Office Stapler',
    description: 'Durable metal stapler, includes 1000 pins.',
    price: 300,
    image: getImageUrl('stapler', 'stapler').url,
    imageHint: getImageUrl('stapler', 'stapler').hint
  },
  {
    id: 'prod_004',
    name: 'Bright Highlighters',
    description: 'Set of 5 fluorescent highlighters.',
    price: 120,
    image: getImageUrl('highlighters', 'highlighters').url,
    imageHint: getImageUrl('highlighters', 'highlighters').hint
  },
  {
    id: 'prod_005',
    name: 'Sticky Notes Pad',
    description: 'A pad of 100 colorful sticky notes.',
    price: 80,
    image: getImageUrl('sticky-notes', 'sticky notes').url,
    imageHint: getImageUrl('sticky-notes', 'sticky notes').hint,
  },
  {
    id: 'prod_006',
    name: 'Crafting Scissors',
    description: 'A pair of sharp, multi-purpose scissors.',
    price: 110,
    image: getImageUrl('scissors', 'scissors').url,
    imageHint: getImageUrl('scissors', 'scissors').hint,
  },
  {
    id: 'serv_001',
    name: 'Printing Service',
    description: 'High-quality A4 color and black & white printing.',
    price: 10,
    isService: true,
    image: getImageUrl('printing-service', 'document printing').url,
    imageHint: getImageUrl('printing-service', 'document printing').hint
  },
  {
    id: 'serv_002',
    name: 'Passport Size Photo',
    description: 'Instant passport, visa, and ID photos.',
    price: 200,
    isService: true,
    image: getImageUrl('passport-photo', 'passport photo').url,
    imageHint: getImageUrl('passport-photo', 'passport photo').hint
  },
];
