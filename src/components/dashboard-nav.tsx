
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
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
  { href: "/dashboard", icon: LayoutGrid, label: "Overview", tooltip: "Overview" },
  { href: "/dashboard/menu", icon: BookOpen, label: "Menu", tooltip: "Menu" },
  { href: "/dashboard/orders", icon: ShoppingCart, label: "Orders", tooltip: "Orders" },
];

const bottomNavItems = [
  { href: "#", icon: Settings, label: "Settings", tooltip: "Settings" },
  { href: "/", icon: LogOut, label: "Log Out", tooltip: "Log Out" },
];

export function DashboardNav() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/dashboard/orders') {
        return pathname.startsWith('/dashboard/orders') || 
               pathname.startsWith('/dashboard/take-order') ||
               pathname.startsWith('/dashboard/reports');
    }
    if (href === '/dashboard') {
        return pathname === href;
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
              tooltip={item.tooltip}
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
              <SidebarMenuButton asChild className={cn("justify-start", item.href === "/" && "text-destructive hover:bg-destructive/10")}  tooltip={item.tooltip}>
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
