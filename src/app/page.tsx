import {
  ArrowRight,
  CookingPot,
  Sandwich,
  Sparkles,
  Utensils,
  UtensilsCrossed,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { menuItems, popularCombos } from '@/lib/data';
import Logo from '@/components/logo';

const categoryIcons: { [key: string]: React.ReactNode } = {
  Burgers: <UtensilsCrossed className="h-6 w-6" />,
  'Noodle/Rice': <Utensils className="h-6 w-6" />,
  Shawarma: <Sandwich className="h-6 w-6" />,
  Momos: <CookingPot className="h-6 w-6" />,
};

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Logo />
          <Button asChild variant="outline">
            <Link href="/dashboard">
              Admin Dashboard
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </header>
      <main className="flex-1">
        <section className="py-20 text-center sm:py-32">
          <div className="container">
            <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Your Cozy Corner, Perfected.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Experience the warmth of freshly brewed coffee and the delight of
              our handcrafted meals. Welcome to your home away from home.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button size="lg">Order Online</Button>
              <Button size="lg" variant="ghost" asChild>
                <Link href="#menu">
                  Explore Menu <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section
          id="popular-combos"
          className="py-12 sm:py-20 bg-secondary/50"
        >
          <div className="container">
            <div className="mb-12 text-center">
              <h2 className="font-headline text-3xl font-bold sm:text-4xl">
                <Sparkles className="mr-3 inline-block h-8 w-8 text-accent" />
                Chef's Popular Combos
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                AI-powered suggestions for the most loved combinations at our
                cafe.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {popularCombos.map((combo, index) => (
                <Card
                  key={index}
                  className="transform-gpu transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <CardHeader>
                    <div className="aspect-video overflow-hidden rounded-md">
                      <Image
                        src={combo.image}
                        alt={combo.name}
                        width={600}
                        height={400}
                        className="h-full w-full object-cover"
                        data-ai-hint={combo.aiHint}
                      />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardTitle className="font-headline text-2xl">
                      {combo.name}
                    </CardTitle>
                    <p className="mt-2 text-muted-foreground">
                      {combo.items.join(' + ')}
                    </p>
                  </CardContent>
                  <CardFooter className="flex justify-between items-center">
                    <p className="text-xl font-bold text-primary">
                      ${combo.price.toFixed(2)}
                    </p>
                    <Button>Add to Cart</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="menu" className="py-20 sm:py-32">
          <div className="container">
            <div className="mb-16 text-center">
              <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
                Our Menu
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Crafted with love, served with a smile. Explore our diverse
                offerings.
              </p>
            </div>
            <div className="space-y-16">
              {Object.entries(menuItems).map(([category, items]) => (
                <div key={category}>
                  <div className="flex items-center gap-4 mb-8">
                    <span className="text-primary">
                      {categoryIcons[category]}
                    </span>
                    <h3 className="font-headline text-3xl font-bold">
                      {category}
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
                    {items.map((item) => (
                      <Card
                        key={item.id}
                        className="overflow-hidden transition-shadow duration-300 hover:shadow-lg"
                      >
                        <CardContent className="p-0">
                          <div className="aspect-square overflow-hidden">
                            <Image
                              src={item.image}
                              alt={item.name}
                              width={400}
                              height={400}
                              className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                              data-ai-hint={item.aiHint}
                            />
                          </div>
                          <div className="p-4">
                            <CardTitle className="text-lg">
                              {item.name}
                            </CardTitle>
                            <p className="mt-2 text-xl font-bold text-primary">
                              ${item.price.toFixed(2)}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-secondary/50">
        <div className="container py-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Cafe Central. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
