export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: 'Novo' | 'Promoção' | 'Bestseller';
  specs: string[];
  rating: number;
  reviews: number;
  inStock: boolean;
  stockCount?: number;
  description: string;
  fullSpecs?: Record<string, string>;
  colors?: string[];
  storage?: string[];
  ram?: string[];
  images?: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
  slug: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  text: string;
  rating: number;
}

export const categories: Category[] = [
  { id: '1', name: 'Laptops & Computadores', icon: '💻', count: 45, slug: 'laptops' },
  { id: '2', name: 'Smartphones', icon: '📱', count: 38, slug: 'smartphones' },
  { id: '3', name: 'Tablets', icon: '📲', count: 22, slug: 'tablets' },
  { id: '4', name: 'Gaming & Consoles', icon: '🎮', count: 31, slug: 'gaming' },
  { id: '5', name: 'Acessórios', icon: '🎧', count: 67, slug: 'acessorios' },
  { id: '6', name: 'Smartwatches & Wearables', icon: '⌚', count: 19, slug: 'smartwatches' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'MacBook Pro 14" M3 Pro',
    category: 'laptops',
    brand: 'Apple',
    price: 189999,
    originalPrice: 219999,
    image: '/images/hero-laptop.png',
    badge: 'Bestseller',
    specs: ['M3 Pro Chip', '18GB RAM', '512GB SSD', 'Retina XDR'],
    rating: 4.9,
    reviews: 127,
    inStock: true,
    stockCount: 8,
    description: 'O MacBook Pro 14" com chip M3 Pro oferece desempenho profissional extraordinário. Com até 18 horas de bateria, ecrã Liquid Retina XDR e sistema de produtividade incomparável.',
    fullSpecs: {
      'Processador': 'Apple M3 Pro (11-core CPU, 14-core GPU)',
      'Memória': '18GB Unified Memory',
      'Armazenamento': '512GB SSD',
      'Ecrã': '14.2" Liquid Retina XDR (3024x1964)',
      'Bateria': 'Até 18 horas de utilização',
      'Peso': '1.61 kg',
      'Portas': '3x Thunderbolt 4, HDMI, SD, MagSafe',
      'Sistema': 'macOS Sonoma',
    },
    colors: ['Cinzento Sideral', 'Prateado'],
    storage: ['512GB', '1TB', '2TB'],
    ram: ['18GB', '36GB'],
    images: ['/images/hero-laptop.png'],
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'smartphones',
    brand: 'Samsung',
    price: 94999,
    originalPrice: 109999,
    image: '/images/hero-smartphone.png',
    badge: 'Promoção',
    specs: ['Snapdragon 8 Gen 3', '12GB RAM', '256GB', '200MP Camera'],
    rating: 4.8,
    reviews: 89,
    inStock: true,
    stockCount: 15,
    description: 'O Galaxy S24 Ultra redefine a experiência smartphone com Galaxy AI, câmara de 200MP e S Pen integrada. Titânio premium com ecrã Dynamic AMOLED 2X.',
    fullSpecs: {
      'Processador': 'Snapdragon 8 Gen 3',
      'Memória': '12GB RAM',
      'Armazenamento': '256GB',
      'Ecrã': '6.8" QHD+ Dynamic AMOLED 2X (3120x1440)',
      'Câmara': '200MP + 50MP + 12MP + 10MP',
      'Bateria': '5000 mAh',
      'Sistema': 'Android 14 / One UI 6.1',
      'Resistência': 'IP68',
    },
    colors: ['Titanium Black', 'Titanium Gray', 'Titanium Violet'],
    storage: ['256GB', '512GB', '1TB'],
    images: ['/images/hero-smartphone.png'],
  },
  {
    id: '3',
    name: 'Lenovo IdeaPad 5 Pro',
    category: 'laptops',
    brand: 'Lenovo',
    price: 72999,
    image: '/images/hero-laptop.png',
    badge: 'Novo',
    specs: ['AMD Ryzen 7', '16GB RAM', '512GB SSD', '2.8K OLED'],
    rating: 4.6,
    reviews: 54,
    inStock: true,
    stockCount: 12,
    description: 'O Lenovo IdeaPad 5 Pro combina desempenho poderoso com um ecrã OLED deslumbrante. Ideal para profissionais e criadores de conteúdo.',
    fullSpecs: {
      'Processador': 'AMD Ryzen 7 7840HS',
      'Memória': '16GB DDR5',
      'Armazenamento': '512GB NVMe SSD',
      'Ecrã': '16" 2.8K OLED (2880x1800) 120Hz',
      'Bateria': 'Até 14 horas',
      'Peso': '1.89 kg',
      'Portas': 'USB-C, USB-A, HDMI 2.1, SD card',
      'Sistema': 'Windows 11 Home',
    },
    colors: ['Storm Grey', 'Cloud Grey'],
    storage: ['512GB', '1TB'],
    ram: ['16GB', '32GB'],
    images: ['/images/hero-laptop.png'],
  },
  {
    id: '4',
    name: 'PlayStation 5 Slim',
    category: 'gaming',
    brand: 'Sony',
    price: 54999,
    image: '/images/hero-laptop.png',
    badge: 'Bestseller',
    specs: ['AMD Zen 2', '16GB GDDR6', '1TB SSD', '4K 120fps'],
    rating: 4.9,
    reviews: 201,
    inStock: true,
    stockCount: 6,
    description: 'A nova PlayStation 5 Slim é mais compacta, com 1TB de armazenamento e todos os jogos exclusivos que conheces e amas.',
    fullSpecs: {
      'Processador': 'AMD Zen 2, 8 cores @ 3.5GHz',
      'GPU': 'AMD RDNA 2, 10.28 TFLOPS',
      'Memória': '16GB GDDR6',
      'Armazenamento': '1TB SSD NVMe',
      'Resolução': 'Até 4K @ 120fps',
      'Áudio': 'Tempest 3D AudioTech',
      'Conectividade': 'Wi-Fi 6, Bluetooth 5.1',
      'Portas': '2x USB-C, 1x USB-A, HDMI 2.1',
    },
    colors: ['Branco', 'Preto'],
    images: ['/images/hero-laptop.png'],
  },
  {
    id: '5',
    name: 'iPad Air M2',
    category: 'tablets',
    brand: 'Apple',
    price: 67999,
    image: '/images/hero-smartphone.png',
    specs: ['M2 Chip', '8GB RAM', '256GB', 'Liquid Retina'],
    rating: 4.7,
    reviews: 73,
    inStock: true,
    stockCount: 20,
    description: 'O iPad Air com chip M2 oferece potência para tudo. Ecrã Liquid Retina de 11", Apple Pencil Pro e Magic Keyboard compatíveis.',
    fullSpecs: {
      'Processador': 'Apple M2',
      'Memória': '8GB',
      'Armazenamento': '256GB',
      'Ecrã': '11" Liquid Retina (2360x1640)',
      'Câmara': '12MP Wide + 12MP Ultra Wide frontal',
      'Bateria': 'Até 10 horas',
      'Conectividade': 'Wi-Fi 6E, Bluetooth 5.3',
      'Sistema': 'iPadOS 17',
    },
    colors: ['Cinzento Sideral', 'Azul', 'Roxo', 'Starlight'],
    storage: ['256GB', '512GB', '1TB'],
    images: ['/images/hero-smartphone.png'],
  },
  {
    id: '6',
    name: 'Sony WH-1000XM5',
    category: 'acessorios',
    brand: 'Sony',
    price: 24999,
    originalPrice: 29999,
    image: '/images/hero-smartphone.png',
    badge: 'Promoção',
    specs: ['ANC Premium', '30h Bateria', 'LDAC', 'Multipoint'],
    rating: 4.8,
    reviews: 156,
    inStock: true,
    stockCount: 25,
    description: 'Os melhores headphones com cancelamento de ruído do mundo. Áudio Hi-Res, 30 horas de bateria e conforto premium o dia todo.',
    fullSpecs: {
      'Driver': '30mm',
      'Resposta Freq.': '4Hz-40,000Hz',
      'ANC': 'Dual Noise Sensor + Auto NC Optimizer',
      'Bateria': '30 horas (ANC ligado)',
      'Carga Rápida': '3 min = 3 horas',
      'Bluetooth': '5.2 (SBC, AAC, LDAC)',
      'Peso': '250g',
      'Microfones': '8 microfones + bone conduction',
    },
    colors: ['Preto', 'Prateado'],
    images: ['/images/hero-smartphone.png'],
  },
  {
    id: '7',
    name: 'Apple Watch Series 9',
    category: 'smartwatches',
    brand: 'Apple',
    price: 42999,
    image: '/images/hero-smartphone.png',
    badge: 'Novo',
    specs: ['S9 Chip', 'Always-On', 'GPS', 'Sensor O2'],
    rating: 4.7,
    reviews: 88,
    inStock: true,
    stockCount: 10,
    description: 'O Apple Watch Series 9 com chip S9 traz o novo gesto Double Tap, ecrã mais brilhante e funcionalidades avançadas de saúde.',
    fullSpecs: {
      'Processador': 'Apple S9 SiP',
      'Ecrã': 'Always-On Retina LTPO OLED',
      'Resistência': 'WR50 / IP6X',
      'Sensores': 'SpO2, ECG, Temperatura, Acelerómetro',
      'Bateria': 'Até 18 horas / 36h Low Power',
      'Conectividade': 'Wi-Fi, Bluetooth 5.3, NFC',
      'Sistema': 'watchOS 10',
      'Compatibilidade': 'iPhone Xs ou posterior',
    },
    colors: ['Midnight', 'Starlight', 'Silver', 'Red'],
    images: ['/images/hero-smartphone.png'],
  },
  {
    id: '8',
    name: 'ASUS ROG Strix G16',
    category: 'laptops',
    brand: 'Asus',
    price: 134999,
    image: '/images/hero-laptop.png',
    badge: 'Novo',
    specs: ['i9-13980HX', 'RTX 4070', '32GB DDR5', '240Hz'],
    rating: 4.8,
    reviews: 42,
    inStock: true,
    stockCount: 5,
    description: 'O portátil gaming definitivo. Intel Core i9, NVIDIA RTX 4070 e ecrã de 240Hz para os gamers mais exigentes.',
    fullSpecs: {
      'Processador': 'Intel Core i9-13980HX',
      'GPU': 'NVIDIA GeForce RTX 4070 8GB',
      'Memória': '32GB DDR5 4800MHz',
      'Armazenamento': '1TB PCIe 4.0 NVMe SSD',
      'Ecrã': '16" QHD+ (2560x1600) 240Hz IPS',
      'Bateria': '90Wh',
      'Peso': '2.5 kg',
      'Teclado': 'Per-key RGB, Anti-ghosting',
    },
    colors: ['Eclipse Gray'],
    storage: ['1TB', '2TB'],
    ram: ['32GB', '64GB'],
    images: ['/images/hero-laptop.png'],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Carlos Manhiça',
    role: 'Engenheiro de Software',
    avatar: '👨‍💻',
    text: 'Comprei o meu MacBook Pro na Smart Solution MZ e fiquei impressionado com o atendimento. Entrega rápida em Maputo e garantia local. Altamente recomendado!',
    rating: 5,
  },
  {
    id: '2',
    name: 'Ana Sitoe',
    role: 'Designer Gráfica',
    avatar: '👩‍🎨',
    text: 'Os melhores preços em electrónicos que encontrei em Moçambique. O suporte via WhatsApp é excepcional — responderam todas as minhas dúvidas em minutos.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Ricardo Tembe',
    role: 'Gamer & Streamer',
    avatar: '🎮',
    text: 'A minha PS5 chegou em perfeitas condições, bem embalada e com factura. A Smart Solution MZ é de confiança para equipamentos gaming.',
    rating: 4,
  },
  {
    id: '4',
    name: 'Fátima Almeida',
    role: 'Empresária',
    avatar: '👩‍💼',
    text: 'Equipei todo o meu escritório com laptops e acessórios da Smart Solution MZ. Preços competitivos e atendimento personalizado. Parceria de longo prazo!',
    rating: 5,
  },
];

export const brands = [
  'Apple', 'Samsung', 'Lenovo', 'HP', 'Asus', 'Dell', 'Xiaomi', 'Sony', 'Microsoft', 'Huawei'
];

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('pt-MZ', {
    style: 'currency',
    currency: 'MZN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}
