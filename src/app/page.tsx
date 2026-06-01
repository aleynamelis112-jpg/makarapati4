"use client"

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, MessageCircle, ArrowRight, Instagram, Mail, Star, Heart, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PRODUCTS, HERO_BANNER, CONTACT_INFO } from '@/lib/constants';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { motion } from "framer-motion";

export default function HomePage() {
  const newArrivals = PRODUCTS.filter(p => p.badge === 'Yeni Ürün');
  const featuredProducts = PRODUCTS.slice(0, 12);

  return (
    <div className="space-y-24 pb-20 overflow-x-hidden bg-background selection:bg-primary/30">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center rounded-[3.5rem] overflow-hidden mt-4 mx-2 md:mx-0 shadow-2xl">
        <img 
          src={HERO_BANNER} 
          alt="Makara Pati Hero" 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.4]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
        
        <div className="relative z-10 text-center space-y-8 px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="bg-primary hover:bg-primary/90 text-white px-10 py-4 rounded-full text-[10px] font-black uppercase tracking-[0.4em] border-none shadow-2xl">
              Konya Atölyesinden %100 El Yapımı
            </Badge>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-[10rem] font-black text-white leading-[0.8] tracking-tighter"
          >
            MAKARA PATİ <br />
            <span className="text-primary italic">LÜKS</span> & <span className="text-white italic">KONFOR</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-xl md:text-3xl text-white/90 font-medium max-w-3xl mx-auto leading-relaxed"
          >
            Eğlenceli ve tatlı patili dostlarımız için içerikler. <br className="hidden md:block" /> Tamamen doğal ahşap ve kusursuz el işçiliği.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center pt-8"
          >
            <Link href="/shop">
              <Button size="lg" className="h-20 px-14 rounded-[2.5rem] text-xl font-black gap-3 shadow-[0_25px_60px_rgba(248,129,61,0.4)] hover:scale-105 transition-all duration-300">
                <ShoppingBag className="w-6 h-6" /> Mağazayı Keşfet
              </Button>
            </Link>
            <div className="flex gap-4">
              <a href={CONTACT_INFO.whatsapp} target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="h-20 w-20 sm:w-auto sm:px-10 rounded-[2.5rem] bg-white/5 backdrop-blur-2xl border-white/20 text-white hover:bg-white/10 hover:scale-105 transition-all">
                  <MessageCircle className="w-8 h-8 text-green-400" />
                  <span className="hidden sm:inline ml-3 font-black uppercase tracking-widest text-xs">WhatsApp</span>
                </Button>
              </a>
              <a href={CONTACT_INFO.instagram} target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="h-20 w-20 sm:w-auto sm:px-10 rounded-[2.5rem] bg-white/5 backdrop-blur-2xl border-white/20 text-white hover:bg-white/10 hover:scale-105 transition-all">
                  <Instagram className="w-8 h-8 text-pink-400" />
                  <span className="hidden sm:inline ml-3 font-black uppercase tracking-widest text-xs">Instagram</span>
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-8 px-6">
        {[
          { icon: Star, label: "Premium Malzeme", sub: "1. Sınıf Ahşap" },
          { icon: Heart, label: "El İşçiliği", sub: "Konya Atölyesi" },
          { icon: ShieldCheck, label: "Garantili", sub: "2 Yıl Güvence" },
          { icon: MessageCircle, label: "7/24 Destek", sub: "WhatsApp Hattı" }
        ].map((item, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -5 }}
            className="bg-white/5 p-8 rounded-[2.5rem] border border-white/5 flex flex-col items-center text-center space-y-3"
          >
            <item.icon className="w-10 h-10 text-primary" />
            <h4 className="font-black uppercase tracking-tighter text-lg">{item.label}</h4>
            <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest">{item.sub}</p>
          </motion.div>
        ))}
      </section>

      {/* New Arrivals Carousel */}
      <section className="space-y-12 px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/5 pb-10">
          <div className="space-y-4">
            <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-none">Yeni Gelenler</h2>
            <p className="text-muted-foreground text-xl">Atölyemizden taze çıkan en yeni tasarımlarımız.</p>
          </div>
          <Link href="/shop">
            <Button variant="link" className="text-primary font-black uppercase tracking-[0.2em] gap-3 group p-0 text-sm">
              Tüm Koleksiyonu Gör <ArrowRight className="w-5 h-5 group-hover:translate-x-3 transition-transform" />
            </Button>
          </Link>
        </div>

        <Carousel opts={{ align: "start", loop: true }} className="w-full">
          <CarouselContent className="-ml-6">
            {newArrivals.map((product) => (
              <CarouselItem key={product.id} className="pl-6 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="group relative bg-white/5 border border-white/5 rounded-[3.5rem] overflow-hidden transition-all hover:border-primary/50 shadow-2xl h-full flex flex-col"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <Badge className="absolute top-10 left-10 bg-primary text-white border-none px-6 py-2.5 font-black uppercase text-[10px] tracking-[0.2em] shadow-2xl">
                      {product.badge}
                    </Badge>
                  </div>
                  <div className="p-10 space-y-8 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <h3 className="text-2xl font-black leading-tight group-hover:text-primary transition-colors italic uppercase">
                        {product.name}
                      </h3>
                      <p className="text-3xl font-black text-primary tracking-tighter">{product.price}</p>
                    </div>
                    <Link href={`/shop/${product.id}`}>
                      <Button className="w-full h-16 rounded-2xl text-xs font-black uppercase tracking-widest hover:scale-105 transition-transform">
                        Detayları İncele
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="hidden md:flex gap-4 mt-8 justify-end px-6">
            <CarouselPrevious className="static translate-y-0 h-14 w-14 bg-white/5 border-white/10 hover:bg-primary hover:text-white transition-all" />
            <CarouselNext className="static translate-y-0 h-14 w-14 bg-white/5 border-white/10 hover:bg-primary hover:text-white transition-all" />
          </div>
        </Carousel>
      </section>

      {/* Featured Grid */}
      <section className="space-y-16 py-12 px-6">
        <div className="text-center space-y-6">
          <Badge variant="outline" className="text-primary border-primary/30 px-8 py-3 rounded-full font-black uppercase tracking-[0.4em] text-[10px]">Pati Koleksiyonu</Badge>
          <h2 className="text-5xl md:text-8xl font-black italic uppercase tracking-tighter">Öne Çıkanlar</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
          {featuredProducts.map((product) => (
            <motion.div 
              key={product.id} 
              whileHover={{ y: -15 }}
              className="group relative bg-white/5 border border-white/5 rounded-[4rem] overflow-hidden transition-all hover:border-primary/30 shadow-2xl duration-500"
            >
              <div className="relative aspect-square overflow-hidden bg-muted">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
              <div className="p-10 space-y-8">
                <div className="space-y-2">
                  <h3 className="text-2xl font-black leading-tight group-hover:text-primary transition-colors line-clamp-2 italic uppercase">
                    {product.name}
                  </h3>
                  <p className="text-3xl font-black text-primary tracking-tighter">{product.price}</p>
                </div>
                <div className="flex flex-col gap-4">
                  <Link href={`/shop/${product.id}`} className="w-full">
                    <Button className="w-full h-16 rounded-[1.8rem] text-xs font-black uppercase tracking-widest shadow-xl">
                      Detayları Gör
                    </Button>
                  </Link>
                  <a href={`${CONTACT_INFO.whatsapp}?text=Merhaba, ${product.name} ürünü hakkında bilgi alabilir miyim?`} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="w-full h-14 rounded-xl text-xs font-bold border-green-500/20 text-green-400 hover:bg-green-500/10 gap-3">
                      <MessageCircle className="w-5 h-5" /> WhatsApp Sipariş
                    </Button>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Professional Footer */}
      <footer className="pt-24 pb-12 px-8 border-t border-white/5 mx-6 bg-white/[0.02] rounded-[4rem] mt-24">
        <div className="grid md:grid-cols-4 gap-16">
          <div className="md:col-span-2 space-y-8">
            <div className="space-y-6">
              <h3 className="text-4xl font-black italic tracking-tighter uppercase text-primary">MAKARA PATİ</h3>
              <p className="text-muted-foreground font-medium text-lg leading-relaxed max-w-md">
                Konya'daki butik atölyemizde, patili dostlarınız için en lüks ve konforlu tasarımları el işçiliği ile üretiyoruz. Doğallık ve estetiği birleştiriyoruz.
              </p>
            </div>
            <div className="flex gap-4">
               <a href={CONTACT_INFO.instagram} target="_blank" rel="noopener noreferrer" className="p-5 bg-white/5 rounded-2xl hover:bg-primary transition-all duration-300 hover:scale-110"><Instagram className="w-6 h-6" /></a>
               <a href={CONTACT_INFO.whatsapp} target="_blank" rel="noopener noreferrer" className="p-5 bg-white/5 rounded-2xl hover:bg-green-500 transition-all duration-300 hover:scale-110"><MessageCircle className="w-6 h-6" /></a>
               <a href={`mailto:${CONTACT_INFO.email}`} className="p-5 bg-white/5 rounded-2xl hover:bg-blue-500 transition-all duration-300 hover:scale-110"><Mail className="w-6 h-6" /></a>
            </div>
          </div>
          
          <div className="space-y-8">
            <h4 className="text-sm font-black uppercase tracking-[0.3em] text-white">Hızlı Menü</h4>
            <nav className="flex flex-col gap-4">
              <Link href="/shop" className="text-muted-foreground hover:text-primary transition-colors font-bold text-lg">Katalog</Link>
              <Link href="/favorites" className="text-muted-foreground hover:text-primary transition-colors font-bold text-lg">Favoriler</Link>
              <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors font-bold text-lg">İletişim</Link>
            </nav>
          </div>

          <div className="space-y-8">
             <h4 className="text-sm font-black uppercase tracking-[0.3em] text-white">İletişim</h4>
             <div className="space-y-6 text-muted-foreground font-bold">
               <div className="space-y-1">
                 <p className="text-[10px] text-primary tracking-widest">ADRES</p>
                 <p className="text-lg">{CONTACT_INFO.address}</p>
               </div>
               <div className="space-y-1">
                 <p className="text-[10px] text-primary tracking-widest">E-POSTA</p>
                 <p className="text-lg">{CONTACT_INFO.email}</p>
               </div>
               <div className="space-y-1">
                 <p className="text-[10px] text-primary tracking-widest">TELEFON</p>
                 <p className="text-lg">{CONTACT_INFO.phone}</p>
               </div>
             </div>
          </div>
        </div>
        
        <div className="text-center pt-20 text-[10px] uppercase tracking-[0.5em] font-black text-muted-foreground/30">
          © 2024 • MAKARA PATİ • KONYA'DA SEVGİYLE ÜRETİLDİ 🐾
        </div>
      </footer>
    </div>
  );
}