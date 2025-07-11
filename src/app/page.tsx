import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Logo from '@/components/custom/logo';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden">
      <Image
        src="https://placehold.co/1920x1080.png"
        alt="Salon background"
        fill
        className="object-cover z-0"
        data-ai-hint="salon interior"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/60 to-transparent z-10" />
      
      <Card className="z-20 w-full max-w-md bg-card/80 backdrop-blur-sm shadow-2xl">
        <CardContent className="p-8 text-center flex flex-col items-center">
          <div className="mb-8">
            <Logo />
          </div>

          <h2 className="font-headline text-4xl font-bold text-primary-foreground mb-3">
            Experience True Luxury
          </h2>

          <p className="text-muted-foreground mb-8 max-w-sm">
            Book your appointment at Velvet Luxe and indulge in an unparalleled salon experience.
          </p>
          
          <Button asChild size="lg" className="w-full font-bold text-lg">
            <Link href="/login">
              Login / Sign Up
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
