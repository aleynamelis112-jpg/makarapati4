
"use client"

import React from 'react';
import { Phone, Instagram, MessageCircle, Mail, MapPin, ExternalLink, Send } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CONTACT_INFO } from '@/lib/constants';
import { motion } from 'framer-motion';

export default function ContactPage() {
  const contactInfo = [
    { 
      label: 'Telefon', 
      value: CONTACT_INFO.phone, 
      icon: Phone, 
      color: 'bg-blue-500/20 text-blue-400',
      action: `tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`
    },
    { 
      label: 'WhatsApp', 
      value: CONTACT_INFO.phone, 
      icon: MessageCircle, 
      color: 'bg-green-500/20 text-green-400',
      action: CONTACT_INFO.whatsapp
    },
    { 
      label: 'Instagram', 
      value: CONTACT_INFO.instagramHandle, 
      icon: Instagram, 
      color: 'bg-pink-500/20 text-pink-400',
      action: CONTACT_INFO.instagram
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-24 py-16 px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-8"
      >
        <Badge variant="outline" className="text-primary border-primary/40 px-8 py-3 rounded-full font-black uppercase tracking-[0.4em] text-[10px]">İletişim Merkezi</Badge>
        <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-none">
          BİZE <span className="text-primary">ULAŞIN</span>
        </h1>
        <p className="text-muted-foreground text-xl max-w-3xl mx-auto font-medium leading-relaxed">
          Dostunuz için en iyi tasarımı birlikte hayal edelim. Sorularınız ve özel siparişleriniz için 7/24 Konya'daki atölyemizden yanınızdayız.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-10">
        {contactInfo.map((info, idx) => (
          <motion.a 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={idx} 
            href={info.action} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="block group"
          >
            <Card className="bg-white/[0.03] border border-white/5 rounded-[3.5rem] hover:border-primary/50 transition-all duration-500 shadow-2xl group-hover:translate-y-[-12px]">
              <CardContent className="p-12 flex flex-col items-center text-center space-y-8">
                <div className={`p-8 rounded-[2.5rem] ${info.color} group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                  <info.icon className="w-12 h-12" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-black uppercase tracking-tighter">{info.label}</h3>
                  <p className="text-xl font-bold text-muted-foreground">{info.value}</p>
                </div>
                <Button variant="ghost" size="sm" className="gap-3 text-xs font-black uppercase tracking-[0.3em] text-primary hover:text-primary hover:bg-primary/10">
                  Bağlan <ExternalLink className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </motion.a>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-20 items-start pt-24 border-t border-white/5">
        <div className="space-y-12">
          <div className="space-y-6">
            <h2 className="text-5xl font-black italic uppercase tracking-tighter">ATÖLYEMİZ</h2>
            <p className="text-muted-foreground text-xl leading-relaxed">
              Makara Pati tasarımları Konya'daki butik atölyemizde sevgiyle ve %100 yerli üretimle hayat bulmaktadır.
            </p>
          </div>
          
          <div className="space-y-8">
            <div className="flex items-center gap-8 bg-white/[0.03] p-8 rounded-[2.5rem] border border-white/5">
              <div className="p-5 rounded-2xl bg-primary/20 shadow-xl"><MapPin className="w-8 h-8 text-primary" /></div>
              <div>
                <p className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-1">LOKASYON</p>
                <p className="text-2xl font-bold">{CONTACT_INFO.address}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-8 bg-white/[0.03] p-8 rounded-[2.5rem] border border-white/5">
              <div className="p-5 rounded-2xl bg-primary/20 shadow-xl"><Mail className="w-8 h-8 text-primary" /></div>
              <div>
                <p className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-1">E-POSTA</p>
                <p className="text-2xl font-bold">{CONTACT_INFO.email}</p>
              </div>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/[0.03] border border-white/5 p-12 rounded-[4rem] space-y-10 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[100px]" />
          <h3 className="text-3xl font-black italic uppercase tracking-tighter">HIZLI MESAJ</h3>
          <div className="space-y-6">
            <div className="space-y-3">
              <label className="text-[11px] font-black uppercase tracking-widest ml-6 text-muted-foreground">Pati Sahibi Adı</label>
              <input type="text" placeholder="Adınız Soyadınız" className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] px-8 py-5 outline-none focus:ring-2 focus:ring-primary/40 transition-all font-bold text-lg" />
            </div>
            <div className="space-y-3">
              <label className="text-[11px] font-black uppercase tracking-widest ml-6 text-muted-foreground">İletişim Adresi</label>
              <input type="email" placeholder="E-posta veya Telefon" className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] px-8 py-5 outline-none focus:ring-2 focus:ring-primary/40 transition-all font-bold text-lg" />
            </div>
            <div className="space-y-3">
              <label className="text-[11px] font-black uppercase tracking-widest ml-6 text-muted-foreground">Hayalinizdeki Tasarım</label>
              <textarea placeholder="Bize biraz anlatın..." className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] px-8 py-5 outline-none focus:ring-2 focus:ring-primary/40 transition-all font-bold text-lg min-h-[180px]" />
            </div>
            <Button className="w-full rounded-[2rem] h-20 text-lg font-black uppercase tracking-widest shadow-2xl gap-4 hover:scale-[1.02] transition-transform">
              <Send className="w-6 h-6" /> Hemen Gönder
            </Button>
          </div>
        </motion.div>
      </div>

      <footer className="text-center pt-24 text-muted-foreground text-[10px] font-black uppercase tracking-[0.5em]">
        © 2024 Makara Pati • Konya'da Sevgiyle Üretildi 🐾
      </footer>
    </div>
  );
}
