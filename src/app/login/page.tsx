
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import Logo from '@/components/logo';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <div className="w-full min-h-screen grid grid-cols-1 lg:grid-cols-2">
       <div className="relative hidden lg:flex flex-col items-center justify-center bg-background p-10 text-white">
        <Image
          src="https://picsum.photos/1200/1800"
          alt="Restaurant interior"
          fill
          className="object-cover"
          data-ai-hint="restaurant interior"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center">
            <div className="mb-4">
                <Logo />
            </div>
            <h1 className="font-headline text-4xl font-bold">
                Welcome to Hungry Wok
            </h1>
            <p className="text-lg text-muted-foreground mt-2">
                Authentic flavors, straight from the wok.
            </p>
        </div>
      </div>
      <div className="flex items-center justify-center p-6">
        <Card className="w-full max-w-sm mx-auto">
          <CardHeader className="text-center space-y-2">
            <CardTitle className="font-headline text-2xl">
              Admin Portal
            </CardTitle>
            <CardDescription>
              Please sign in to continue
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@example.com"
                  required
                  defaultValue="admin@example.com"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required defaultValue="password" />
              </div>
              <Button type="submit" className="w-full mt-2" onClick={handleLogin}>
                Sign In
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
