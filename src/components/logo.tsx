import { UtensilsCrossed } from 'lucide-react';
import Link from 'next/link';

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2"
    >
      <UtensilsCrossed className="h-6 w-6 text-primary" />
      <span className="font-headline text-xl font-bold group-data-[[data-collapsible=icon]]:hidden group-data-[state=collapsed]:hidden">
        Cafe Central
      </span>
    </Link>
  );
}
