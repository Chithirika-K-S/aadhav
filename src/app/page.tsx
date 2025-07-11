'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Logo from '@/components/custom/logo';

export default function Home() {
  const router = useRouter();

  const handleLogin = () => {
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-xs mx-auto text-center">
        <Logo />
        <h1 className="text-3xl font-headline font-bold text-primary my-8">
          Velvet Luxe Appointments
        </h1>
        <Button onClick={handleLogin} size="lg" className="w-full">
          Login
        </Button>
      </div>
    </div>
  );
}
