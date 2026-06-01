"use client"

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ShoppingBag, Heart, Phone, ShoppingCart, Menu, X, Instagram, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { CONTACT_INFO } from '@/lib/constants';

const navItems = [
  { name: 'Ana Sayfa', icon: Home, href: '/' },
  { name: 'Tüm Ürünler', icon: ShoppingBag, href: '/shop' },
  { name: 'Favoriler', icon: Heart, href: '/favorites' },
  { name: 'İletişim', icon: Phone, href: '/contact' },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-5 group">
          <div className="w-12 h-12 relative flex items-center justify-center bg-white/5 rounded-2xl border border-white/10 overflow-hidden shadow-xl">
            <img 
              src="/logo.jpg" 
              alt="Makara Pati" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
          <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-orange-400 tracking-tighter uppercase italic">
            MAKARA PATİ
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-[11px] font-black uppercase tracking-[0.3em] transition-all hover:text-primary relative py-3",
                  isActive ? "text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary after:rounded-full" : "text-muted-foreground"
                )}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-5">
          <Link href="/favorites">
            <Button variant="ghost" size="icon" className="relative hover:bg-primary/10 hover:text-primary rounded-2xl w-12 h-12 bg-white/5">
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute -top-2 -right-2 bg-primary text-[10px] font-black w-6 h-6 flex items-center justify-center rounded-full text-white ring-4 ring-background shadow-2xl">
                0
              </span>
            </Button>
          </Link>

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-2xl w-12 h-12 bg-white/5 hover:bg-white/10">
                  <Menu className="w-7 h-7" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background/98 backdrop-blur-3xl border-white/5 w-[85%] p-0">
                <div className="flex flex-col h-full p-10 space-y-12">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <img src="/logo.jpg" alt="Logo" className="w-12 h-12 rounded-2xl object-cover shadow-2xl" />
                      <span className="text-2xl font-black tracking-tighter text-primary italic">MAKARA PATİ</span>
                    </div>
                    <SheetClose className="p-3 bg-white/5 rounded-2xl">
                       <X className="w-6 h-6" />
                    </SheetClose>
                  </div>
                  
                  <nav className="flex flex-col gap-5 pt-8">
                    {navItems.map((item) => (
                      <SheetClose asChild key={item.href}>
                        <Link
                          href={item.href}
                          className={cn(
                            "text-3xl font-black uppercase tracking-tighter flex items-center gap-6 p-6 rounded-[2rem] transition-all",
                            pathname === item.href ? "bg-primary text-white shadow-2xl shadow-primary/30 scale-[1.02]" : "text-muted-foreground hover:bg-white/5"
                          )}
                        >
                          <item.icon className="w-8 h-8" />
                          {item.name}
                        </Link>
                      </SheetClose>
                    ))}
                  </nav>

                  <div className="mt-auto space-y-6 pt-10 border-t border-white/5">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground text-center">Sosyal Medya</p>
                    <div className="flex justify-center gap-6">
                       <a href={CONTACT_INFO.instagram} target="_blank" rel="noopener noreferrer" className="p-5 bg-white/5 rounded-3xl hover:bg-primary transition-colors"><Instagram className="w-7 h-7" /></a>
                       <a href={CONTACT_INFO.whatsapp} target="_blank" rel="noopener noreferrer" className="p-5 bg-white/5 rounded-3xl hover:bg-green-500 transition-colors"><MessageCircle className="w-7 h-7" /></a>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}