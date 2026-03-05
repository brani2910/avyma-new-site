"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, Search } from "lucide-react";

const navigation = [
  { name: "Leistungen", href: "#leistungen" },
  { name: "Lösungen", href: "#loesungen" },
  { name: "Über uns", href: "#ueber-uns" },
  { name: "Referenzen", href: "#referenzen" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#1e2832]/95 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-[#1a8a9e] font-bold text-2xl tracking-wider font-['Raleway']">
              A<span className="text-[#0a5a6e]">V</span>YMA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-300 hover:text-white text-sm font-medium transition-colors relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0a5a6e] group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Button
              variant="outline"
              className="border-gray-500 text-white hover:bg-white/10 hover:border-white"
            >
              Kontakt
            </Button>
            <Button className="bg-[#0a5a6e] hover:bg-[#086070] text-white">
              Beratung anfragen
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white p-2"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-white/10">
            <nav className="flex flex-col gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-gray-300 hover:text-white text-lg font-medium py-3 px-2 border-b border-white/10 transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-3">
              <Button
                variant="outline"
                className="w-full border-gray-500 text-white hover:bg-white/10"
              >
                Kontakt
              </Button>
              <Button className="w-full bg-[#0a5a6e] hover:bg-[#086070]">
                Beratung anfragen
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
