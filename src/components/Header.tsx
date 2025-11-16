"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Menu, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";

interface HeaderProps {
  onMobileMenuClick: () => void;
}

export function Header({ onMobileMenuClick }: HeaderProps) {
  const router = useRouter();

  return (
    <header className="flex h-16 items-center gap-4 border-b bg-white px-4 md:px-6 sticky top-0 z-30">
      {/* --- Mobile Menu Button --- */}
      <Button
        variant="outline"
        size="icon"
        className="shrink-0 md:hidden"
        onClick={onMobileMenuClick}
      >
        <Menu className="h-5 w-5" />
        <span className="sr-only">Toggle navigation menu</span>
      </Button>

      <div className="w-full flex-1">
        <div className="hidden md:flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <span>Blissful Hearts Homecare Dashboard</span>
        </div>
      </div>
    </header>
  );
}
