
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart2,
  BookOpen,
  LayoutGrid,
  LogOut,
  Settings,
  ShoppingCart,
} from "lucide-react";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", icon: LayoutGrid, label: "Overview" },
  { href: "/dashboard/menu", icon: BookOpen, label: "Menu" },
  { href: "/dashboard/orders", icon: ShoppingCart, label: "Orders" },
];

const bottomNavItems = [
  { href: "#", icon: Settings, label: "Settings" },
  { href: "/", icon: LogOut, label: "Log Out" },
];

export function DashboardNav() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/dashboard/orders') {
        return pathname.startsWith('/dashboard/orders') || 
               pathname.startsWith('/dashboard/take-order') ||
               pathname.startsWith('/dashboard/reports');
    }
    return pathname.startsWith(href);
  }

  return (
    <>
      <SidebarMenu>
        {navItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              asChild
              isActive={isActive(item.href)}
              className="justify-start"
            >
              <Link href={item.href}>
                <item.icon />
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>

      <div className="mt-auto">
        <SidebarMenu>
          {bottomNavItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton asChild className={cn("justify-start", item.href === "/" && "text-destructive hover:bg-destructive/10")}>
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </div>
    </>
  );
}
