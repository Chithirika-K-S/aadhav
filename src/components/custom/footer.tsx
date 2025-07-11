import { Clock, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-primary/90 text-primary-foreground backdrop-blur-sm mt-auto z-10">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h2 className="font-headline text-2xl font-bold">Velvet Luxe</h2>
            <p className="text-sm text-primary-foreground/80">
              Indulge in luxury and style. Your personal oasis for beauty and relaxation.
            </p>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-headline text-lg font-semibold">About Us</h3>
            <p className="text-sm text-primary-foreground/80">
              Velvet Luxe is a premium salon dedicated to providing exceptional beauty services in a serene and luxurious environment. Our expert stylists are here to make you look and feel your best.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-headline text-lg font-semibold">Contact & Visit</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4" />
                <a href="mailto:contact@velvetluxe.com" className="hover:underline">contact@velvetluxe.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4" />
                <span>(123) 456-7890</span>
              </li>
               <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4" />
                <span>123 Luxury Lane, Glamour City</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4" />
                <span>Mon - Sat: 9am - 7pm</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-headline text-lg font-semibold">Follow Us</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-3">
                <Instagram className="h-4 w-4" />
                <Link href="#" className="hover:underline" target="_blank" rel="noopener noreferrer">@velvetluxe_salon</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Velvet Luxe Appointments. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
