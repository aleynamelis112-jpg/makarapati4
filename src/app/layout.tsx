import type {Metadata} from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Makara Pati | Lüks El Yapımı Kedi ve Köpek Mobilyaları',
  description: 'Konya atölyemizde doğal ahşaptan el işçiliği ile üretilen, şık ve konforlu kedi evleri, duvar oyun parkları ve mama istasyonları.',
  keywords: 'makara pati, kedi evi, köpek mobilyası, el yapımı kedi mobilyası, konya kedi evi, duvar oyun parkı',
  openGraph: {
    title: 'Makara Pati | El Yapımı Pati Mobilyaları',
    description: 'Dostlarınız için lüks ve konforun buluştuğu nokta.',
    images: ['/1.jpeg'],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans min-h-screen bg-background text-foreground antialiased selection:bg-primary/30">
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1 w-full max-w-7xl mx-auto">
            {children}
          </main>
        </div>
        <Toaster />
      </body>
    </html>
  );
}