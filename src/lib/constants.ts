export const SITE_LOGO = "/logo.jpg";
export const HERO_BANNER = "/1.jpeg";

export const CONTACT_INFO = {
  phone: "+90 547 571 71 77",
  whatsapp: "https://wa.me/905475717177",
  instagram: "https://instagram.com/makara.pati",
  instagramHandle: "@makara.pati",
  email: "makarapati.com@gmail.com",
  address: "Konya, Türkiye"
};

export interface Product {
  id: string;
  name: string;
  category: 'park' | 'house' | 'station';
  price: string;
  description: string;
  image: string;
  badge: string;
  features: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: '20',
    name: 'Elit Safir Duvar Parkuru',
    category: 'park',
    price: '34.500 TL',
    description: 'Yeni nesil tasarım anlayışıyla üretilen, en kaliteli ahşap ve işçilikle donatılmış premium duvar parkuru.',
    image: '/20.jpeg',
    badge: 'Yeni Ürün',
    features: ["Akıllı Montaj Sistemi", "Gizli Kablo Kanalları", "Premium Huş Dokusu", "Dayanıklı Jüt Halat"]
  },
  {
    id: '21',
    name: 'Venedik Kedi Şatosu',
    category: 'house',
    price: '28.900 TL',
    description: 'Venedik mimarisinden esinlenilen, çok katlı ve geniş pencereli lüks kedi evi.',
    image: '/21.jpeg',
    badge: 'Yeni Ürün',
    features: ["3 Katlı Yaşam Alanı", "Yıkanabilir Velvet Minder", "El İşçiliği Oymalar", "Geniş Gözlem Terası"]
  },
  {
    id: '22',
    name: 'Zen Master Mama İstasyonu',
    category: 'station',
    price: '5.200 TL',
    description: 'Dostunuzun omurga sağlığı için ergonomik açıyla tasarlanmış minimalist beslenme ünitesi.',
    image: '/22.jpeg',
    badge: 'Yeni Ürün',
    features: ["15 Derece Eğimli Kaplar", "Antibakteriyel Yüzey", "Paslanmaz Çelik", "Kaymaz Taban"]
  },
  {
    id: '23',
    name: 'İskandinav Duvar Modülü',
    category: 'park',
    price: '11.800 TL',
    description: 'Minimalist İskandinav tarzını yansıtan modüler duvar raf seti.',
    image: '/23.jpeg',
    badge: 'Yeni Ürün',
    features: ["Modüler Tasarım", "Doğal Yağ Cilası", "Kolay Kurulum", "Yüksek Taşıma Gücü"]
  },
  {
    id: '24',
    name: 'Kuzey Yıldızı Uyku Kapsülü',
    category: 'house',
    price: '9.400 TL',
    description: 'Tamamen kapalı, loş ve huzurlu bir uyku deneyimi sunan modern kedi yuvası.',
    image: '/24.jpeg',
    badge: 'Yeni Ürün',
    features: ["Loş İç Mekan", "Yüksek Kalite Kontra", "Nefes Alan Tasarım", "Kompakt Yapı"]
  },
  {
    id: '1',
    name: 'Mega Duvar Oyun Parkı',
    category: 'park',
    price: '38.500 TL',
    description: 'Dostlarınız için devasa bir yaşam alanı. Masif ahşap tasarım.',
    image: '/1.jpeg',
    badge: 'En Popüler',
    features: ["4 Adet İzleme Yuvası", "2 Adet Asma Köprü", "Masif Çam"]
  },
  {
    id: '2',
    name: 'Sanat Paneli Parkuru',
    category: 'park',
    price: '15.250 TL',
    description: 'LED aydınlatmalı ve el boyaması detaylı duvar paneli.',
    image: '/2.jpeg',
    badge: 'Özel Tasarım',
    features: ["LED Aydınlatma", "El Boyaması", "Keten Tırmalama"]
  },
  {
    id: '3',
    name: 'Endüstriyel Master Seri',
    category: 'park',
    price: '24.000 TL',
    description: 'Metal borular ve masif ahşabın endüstriyel uyumu.',
    image: '/3.jpeg',
    badge: 'Klasik',
    features: ["Metal İskelet", "Yüksek Taşıma", "Modern Tasarım"]
  },
  {
    id: '4',
    name: 'Loft Kedi Yuvası',
    category: 'house',
    price: '9.800 TL',
    description: 'Minimalist ev dekorasyonuna uygun modern kedi yuvası.',
    image: '/4.jpeg',
    badge: 'Trend',
    features: ["Geniş İç Hacim", "Yıkanabilir Minder", "Dayanıklı Gövde"]
  },
  {
    id: '5',
    name: 'Galaksi Tırmanma Seti',
    category: 'park',
    price: '12.400 TL',
    description: 'Kompakt duvar parkuru tırmanma basamakları.',
    image: '/5.jpeg',
    badge: 'Popüler',
    features: ["6 Adet Basamak", "Gözlem Balkonu", "Kaymaz Yüzey"]
  },
  {
    id: '6',
    name: 'Premium Kedi Kulesi',
    category: 'house',
    price: '18.900 TL',
    description: 'Çok katlı ve tırmalama alanlı lüks kedi mobilyası.',
    image: '/6.jpeg',
    badge: 'Premium',
    features: ["3 Katlı", "Sisal Tırmalama", "Gizli Bölme"]
  },
  {
    id: '7',
    name: 'Doğa Serisi Oyun Alanı',
    category: 'park',
    price: '21.500 TL',
    description: 'Doğal ağaç dokusunu koruyan organik oyun kompleksi.',
    image: '/7.jpeg',
    badge: 'Eko-Seri',
    features: ["Organik Formlar", "Keten İpler", "Doğal Yağ"]
  },
  {
    id: '8',
    name: 'Minimalist Raf Seti',
    category: 'park',
    price: '7.200 TL',
    description: 'Estetik katan 3 parçalı kedi dinlenme raf seti.',
    image: '/8.jpeg',
    badge: 'Stokta',
    features: ["3 Adet Raf", "Gizli Bağlantı", "Yumuşak Kumaş"]
  },
  {
    id: '9',
    name: 'Konfor Uyku Köşesi',
    category: 'house',
    price: '6.400 TL',
    description: 'Dostunuzun en sevdiği uyku alanı olacak tasarım.',
    image: '/9.jpeg',
    badge: 'Çok Satan',
    features: ["Yerden Yüksek", "Yumuşak İç Alan", "Hava Alan Gövde"]
  },
  {
    id: '10',
    name: 'Pencere Balkon Platformu',
    category: 'park',
    price: '4.800 TL',
    description: 'Pencere kenarına monte edilebilen izleme balkonu.',
    image: '/10.jpeg',
    badge: 'Pratik',
    features: ["Vantuz Sistemi", "Geniş İzleme", "Kolay Kurulum"]
  },
  {
    id: '11',
    name: 'Geometrik Küp Yuva',
    category: 'house',
    price: '11.200 TL',
    description: 'Geometrik tasarımıyla dikkat çeken kedi evi.',
    image: '/11.jpeg',
    badge: 'Özel',
    features: ["Masif Huş", "Çıkarılabilir Yatak", "Modern Çizgi"]
  },
  {
    id: '12',
    name: 'Şeffaf Gözlem Tüneli',
    category: 'park',
    price: '14.600 TL',
    description: 'Duvara monte edilen şeffaf akrilik tünel.',
    image: '/12.jpeg',
    badge: 'İnovatif',
    features: ["Şeffaf Akrilik", "Masif Çerçeve", "Havalandırma"]
  },
  {
    id: '13',
    name: 'Ergonomik Mama Standı',
    category: 'station',
    price: '3.900 TL',
    description: 'Duruş bozukluğunu önleyen ergonomik mama standı.',
    image: '/13.jpeg',
    badge: 'Sağlıklı',
    features: ["Ergonomik Boy", "Paslanmaz Çelik", "Kaymaz Ayak"]
  },
  {
    id: '14',
    name: 'Dinamik Duvar Seti',
    category: 'park',
    price: '27.500 TL',
    description: 'Tırmanma ve zıplama alanlarını birleştiren set.',
    image: '/14.jpeg',
    badge: 'Geniş Set',
    features: ["Simal Direk", "Hamak Alanı", "Modüler Yapı"]
  },
  {
    id: '15',
    name: 'Zen Dinlenme Evi',
    category: 'house',
    price: '13.400 TL',
    description: 'Sessiz ve huzurlu bir uyku için tasarlanmış kedi evi.',
    image: '/15.jpeg',
    badge: 'Huzur',
    features: ["Loş İç Mekan", "Sessiz Materyal", "Doğal Doku"]
  },
  {
    id: '16',
    name: 'Esnek Asma Köprü',
    category: 'park',
    price: '5.600 TL',
    description: 'İki üniteyi birleştiren esnek ahşap köprü.',
    image: '/16.jpeg',
    badge: 'Eğlenceli',
    features: ["Esnek Yapı", "Dayanıklı Halat", "Kaymaz Basamak"]
  },
  {
    id: '17',
    name: 'Duvar Tipi Kapalı Yuva',
    category: 'house',
    price: '10.800 TL',
    description: 'Yerden yüksekte güvenle uyumak için duvar yuvası.',
    image: '/17.jpeg',
    badge: 'Güvenli',
    features: ["Yüksek Taşıma", "Geniş Giriş", "Minder Dahil"]
  },
  {
    id: '18',
    name: 'Komple Aktivite Duvarı',
    category: 'park',
    price: '42.000 TL',
    description: 'Odanızın bir duvarını tamamen dostunuza ayıran set.',
    image: '/18.jpeg',
    badge: 'Full Paket',
    features: ["Her Şey Dahil", "Özel Montaj", "Lüks Kaplama"]
  },
  {
    id: '19',
    name: 'Masif Tırmalama Kolonu',
    category: 'park',
    price: '8.500 TL',
    description: 'Doğal jüt ip sarılı tavan bağlantılı kolon.',
    image: '/19.jpeg',
    badge: 'Dayanıklı',
    features: ["Doğal Jüt İp", "Tavan Bağlantısı", "Masif Çekirdek"]
  }
];