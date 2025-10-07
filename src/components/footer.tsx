import { BookMarked, Mail, Phone, ShoppingCart, Printer, Camera } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="flex items-center gap-2 mb-4">
                <BookMarked className="h-8 w-8 text-primary" />
                <span className="font-headline text-2xl font-bold">
                  Future Bright Stationery
                </span>
            </Link>
            <p className="text-sm text-muted-foreground text-center md:text-left">Your local one-stop shop for all stationery needs.</p>
          </div>
          
          <div>
            <h3 className="font-headline text-lg font-semibold mb-4 text-center md:text-left">Contact Us</h3>
            <ul className="space-y-2 text-sm text-muted-foreground text-center md:text-left">
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <Printer className="h-4 w-4" />
                <Link href="/print" className="hover:text-primary transition-colors">Printing Services</Link>
              </li>
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <Camera className="h-4 w-4" />
                <Link href="/print?tab=passport" className="hover:text-primary transition-colors">Passport Photos</Link>
              </li>
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <Phone className="h-4 w-4" />
                <span>+91 989-110-6958</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-headline text-lg font-semibold mb-4 text-center md:text-left">Quick Links</h3>
            <ul className="space-y-2 text-sm text-center md:text-left">
                <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
                <li><Link href="/login" className="text-muted-foreground hover:text-primary transition-colors">Login / Signup</Link></li>
                <li><Link href="/profile" className="text-muted-foreground hover:text-primary transition-colors">My Profile</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Future Bright Stationery. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
