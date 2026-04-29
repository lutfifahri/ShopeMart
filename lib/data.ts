export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  description: string
  rating: number
  sold: number
  category: string
  stock: number
}

export interface Supplier {
  id: string
  name: string
  email: string
  phone: string
  address: string
  productsCount: number
}

export interface Order {
  id: string
  customer: string
  products: string[]
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  date: string
}

export interface Payment {
  id: string
  orderId: string
  amount: number
  method: 'transfer' | 'credit_card' | 'e_wallet' | 'cod'
  status: 'pending' | 'completed' | 'failed' | 'refunded'
  date: string
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    price: 299000,
    originalPrice: 450000,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and comfortable over-ear design. Perfect for music lovers and professionals.',
    rating: 4.8,
    sold: 2500,
    category: 'Electronics',
    stock: 150
  },
  {
    id: '2',
    name: 'Smartwatch Pro Series',
    price: 1250000,
    originalPrice: 1500000,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    description: 'Advanced smartwatch with health monitoring, GPS tracking, and 7-day battery life. Water resistant up to 50 meters.',
    rating: 4.9,
    sold: 1800,
    category: 'Electronics',
    stock: 75
  },
  {
    id: '3',
    name: 'Premium Leather Backpack',
    price: 450000,
    originalPrice: 600000,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    description: 'Stylish genuine leather backpack with laptop compartment. Perfect for work and travel with multiple pockets.',
    rating: 4.7,
    sold: 3200,
    category: 'Fashion',
    stock: 200
  },
  {
    id: '4',
    name: 'Running Shoes Ultra Light',
    price: 850000,
    originalPrice: 1100000,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    description: 'Lightweight running shoes with responsive cushioning and breathable mesh upper. Ideal for marathon runners.',
    rating: 4.6,
    sold: 4500,
    category: 'Sports',
    stock: 300
  },
  {
    id: '5',
    name: 'Mechanical Gaming Keyboard',
    price: 750000,
    originalPrice: 900000,
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400&h=400&fit=crop',
    description: 'RGB mechanical keyboard with hot-swappable switches, aluminum frame, and programmable macros.',
    rating: 4.8,
    sold: 1200,
    category: 'Electronics',
    stock: 85
  },
  {
    id: '6',
    name: 'Minimalist Desk Lamp',
    price: 185000,
    originalPrice: 250000,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop',
    description: 'Modern LED desk lamp with adjustable brightness and color temperature. USB charging port included.',
    rating: 4.5,
    sold: 890,
    category: 'Home',
    stock: 120
  },
  {
    id: '7',
    name: 'Portable Power Bank 20000mAh',
    price: 320000,
    originalPrice: 400000,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop',
    description: 'High-capacity power bank with fast charging support. Charge multiple devices simultaneously.',
    rating: 4.7,
    sold: 5600,
    category: 'Electronics',
    stock: 400
  },
  {
    id: '8',
    name: 'Ceramic Coffee Mug Set',
    price: 125000,
    originalPrice: 175000,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=400&fit=crop',
    description: 'Set of 4 handcrafted ceramic mugs. Microwave and dishwasher safe with elegant minimalist design.',
    rating: 4.4,
    sold: 720,
    category: 'Home',
    stock: 180
  },
  {
    id: '9',
    name: 'Wireless Charging Pad',
    price: 199000,
    originalPrice: 280000,
    image: 'https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?w=400&h=400&fit=crop',
    description: 'Fast wireless charger compatible with all Qi-enabled devices. Sleek design with LED indicator.',
    rating: 4.6,
    sold: 2100,
    category: 'Electronics',
    stock: 250
  },
  {
    id: '10',
    name: 'Canvas Tote Bag',
    price: 89000,
    originalPrice: 120000,
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400&h=400&fit=crop',
    description: 'Eco-friendly canvas tote bag with internal pockets. Perfect for shopping and daily use.',
    rating: 4.3,
    sold: 3800,
    category: 'Fashion',
    stock: 500
  },
  {
    id: '11',
    name: 'Yoga Mat Premium',
    price: 275000,
    originalPrice: 350000,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop',
    description: 'Extra thick yoga mat with non-slip surface. Includes carrying strap and alignment guides.',
    rating: 4.7,
    sold: 1500,
    category: 'Sports',
    stock: 200
  },
  {
    id: '12',
    name: 'Stainless Steel Water Bottle',
    price: 145000,
    originalPrice: 200000,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop',
    description: 'Double-wall insulated bottle keeps drinks cold 24h or hot 12h. BPA-free and leak-proof.',
    rating: 4.8,
    sold: 4200,
    category: 'Sports',
    stock: 350
  }
]

export const suppliers: Supplier[] = [
  { id: '1', name: 'Tech Solutions Ltd', email: 'contact@techsolutions.com', phone: '+62 812 3456 7890', address: 'Jakarta Selatan', productsCount: 45 },
  { id: '2', name: 'Fashion Forward Inc', email: 'sales@fashionforward.com', phone: '+62 813 4567 8901', address: 'Bandung', productsCount: 120 },
  { id: '3', name: 'Sports Gear Pro', email: 'info@sportsgear.com', phone: '+62 814 5678 9012', address: 'Surabaya', productsCount: 78 },
  { id: '4', name: 'Home Essentials Co', email: 'order@homeessentials.com', phone: '+62 815 6789 0123', address: 'Yogyakarta', productsCount: 95 },
  { id: '5', name: 'Digital World', email: 'support@digitalworld.com', phone: '+62 816 7890 1234', address: 'Medan', productsCount: 62 },
]

export const orders: Order[] = [
  { id: 'ORD001', customer: 'Budi Santoso', products: ['Wireless Bluetooth Headphones', 'Power Bank'], total: 619000, status: 'delivered', date: '2024-01-15' },
  { id: 'ORD002', customer: 'Siti Rahayu', products: ['Smartwatch Pro Series'], total: 1250000, status: 'shipped', date: '2024-01-16' },
  { id: 'ORD003', customer: 'Ahmad Wijaya', products: ['Running Shoes', 'Yoga Mat'], total: 1125000, status: 'processing', date: '2024-01-17' },
  { id: 'ORD004', customer: 'Dewi Lestari', products: ['Leather Backpack', 'Canvas Tote'], total: 539000, status: 'pending', date: '2024-01-18' },
  { id: 'ORD005', customer: 'Rizki Pratama', products: ['Gaming Keyboard', 'Wireless Charger'], total: 949000, status: 'delivered', date: '2024-01-14' },
  { id: 'ORD006', customer: 'Anita Kusuma', products: ['Coffee Mug Set', 'Desk Lamp'], total: 310000, status: 'cancelled', date: '2024-01-13' },
  { id: 'ORD007', customer: 'Hendra Setiawan', products: ['Water Bottle', 'Headphones'], total: 444000, status: 'shipped', date: '2024-01-16' },
]

export const payments: Payment[] = [
  { id: 'PAY001', orderId: 'ORD001', amount: 619000, method: 'e_wallet', status: 'completed', date: '2024-01-15' },
  { id: 'PAY002', orderId: 'ORD002', amount: 1250000, method: 'credit_card', status: 'completed', date: '2024-01-16' },
  { id: 'PAY003', orderId: 'ORD003', amount: 1125000, method: 'transfer', status: 'pending', date: '2024-01-17' },
  { id: 'PAY004', orderId: 'ORD004', amount: 539000, method: 'cod', status: 'pending', date: '2024-01-18' },
  { id: 'PAY005', orderId: 'ORD005', amount: 949000, method: 'e_wallet', status: 'completed', date: '2024-01-14' },
  { id: 'PAY006', orderId: 'ORD006', amount: 310000, method: 'transfer', status: 'refunded', date: '2024-01-13' },
  { id: 'PAY007', orderId: 'ORD007', amount: 444000, method: 'credit_card', status: 'completed', date: '2024-01-16' },
]

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
