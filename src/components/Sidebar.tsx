"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Settings,
  Home,
  LifeBuoy,
  LogOut,
  Heart,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";

// Import REAL shadcn/ui components
import { Button } from "@/components/ui/button";

// Define the navigation items
const navItems = [
  { name: "Explorer", href: "/dashboard", icon: LayoutDashboard },
  { name: "Settings", href: "/settings", icon: Settings },
];

interface AppSidebarProps {
  onNavItemClick?: () => void; // Optional: Function to call on nav click (e.g., close mobile sheet)
}

export function AppSidebar({ onNavItemClick }: AppSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const handleNavClick = () => {
    if (onNavItemClick) {
      onNavItemClick();
    }
  };

  const handleLogOut = async () => {
    await supabase.auth.signOut();
    router.push("/"); // Redirect to home page
    router.refresh(); // Refresh the session state
  };

  return (
    <div className={cn("flex flex-col h-full bg-white")}>
      {/* Logo/Header */}
      <div className="items-center gap-2 px-4 py-4 h-16">
        <Heart className="m-auto h-8 w-8 text-pink-500" />
      </div>

      {/* Navigation */}
      <div className="flex-1 flex flex-col gap-y-2 pt-4 px-2">
        {navItems.map((item) => (
          <Button
            asChild
            key={item.name}
            variant={pathname === item.href ? "outline" : "ghost"}
            className="w-full justify-start gap-2"
            onClick={handleNavClick}
          >
            <Link href={item.href}>
              <item.icon className="h-4 w-4 text-teal-800" />
              {item.name}
            </Link>
          </Button>
        ))}
      </div>
      <div className="mt-auto p-4 border-t">
        {/* --- 4. Logout Button (Added) --- */}
        <Button
          variant="ghost"
          className="w-full justify-start gap-2 mt-2 cursor-pointer"
          onClick={handleLogOut}
        >
          <LogOut className="h-4 w-4 text-teal-800" />
          <span>Log Out</span>
        </Button>
      </div>
    </div>
  );
}
