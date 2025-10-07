import { ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { BookMarked } from 'lucide-react';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-10rem)] bg-background py-12">
      <Card className="w-full max-w-md p-8 shadow-2xl">
        <div className="text-center mb-8">
            <div className="inline-block">
                <BookMarked className="h-12 w-12 text-primary" />
            </div>
            <h1 className="font-headline text-3xl font-bold mt-4">Future Bright Stationery</h1>
            <p className="text-muted-foreground">Your local supply store</p>
        </div>
        {children}
      </Card>
    </div>
  );
}
