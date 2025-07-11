'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Logo from '@/components/custom/logo';
import Link from 'next/link';

export default function Home() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white p-4">
      <div className="w-full max-w-sm mx-auto">
        <div className="mb-6">
            <Logo size="md" />
        </div>

        <Tabs defaultValue="email" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="email">Email</TabsTrigger>
            <TabsTrigger value="mobile">Mobile</TabsTrigger>
          </TabsList>
          <TabsContent value="email">
              <form onSubmit={handleLogin} className="pt-4">
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="m@example.com" required />
                  </div>
                  <Button type="submit" className="w-full">Sign In</Button>
                </div>
              </form>
          </TabsContent>
          <TabsContent value="mobile">
              <form onSubmit={handleLogin} className="pt-4">
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="mobile">Mobile Number</Label>
                    <Input id="mobile" type="tel" placeholder="+1 (555) 000-0000" required />
                  </div>
                  <Button type="submit" className="w-full">Sign In</Button>
                </div>
              </form>
          </TabsContent>
        </Tabs>
        <div className="mt-4 text-center text-sm text-gray-500">
          Don&apos;t have an account?{' '}
          <Link href="#" className="underline text-purple-700">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}
