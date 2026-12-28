
export interface Product {
  id: number;
  shopId: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string | null;
  stock: number;
  rating: number;
  highlights: string[];
  delivery: {
    fee: number;
    time: string;
    area: string;
    returns: string;
  };
  plans: {
    months: number;
    interest: number;
  }[];
}

export const products: Product[] = [
  {
    id: 1,
    shopId: 1,
    name: "Wireless Headphones",
    description: "Comfortable wireless headphones with clear sound and long battery life.",
    price: 129.900,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    stock: 24,
    rating: 4.8,
    highlights: [
      "High-quality wireless sound",
      "Long-lasting battery",
      "Comfortable over-ear design",
    ],
    delivery: {
      fee: 7,
      time: "2 to 4 days",
      area: "All of Tunisia",
      returns: "7-day returns",
    },
    plans: [
      { months: 3, interest: 0.03 },
      { months: 6, interest: 0.06 },
      { months: 12, interest: 0.12 },
    ],
  },
  {
    id: 2,
    shopId: 1,
    name: "Smart Watch",
    description: "Modern smartwatch with fitness tracking and notifications.",
    price: 189.900,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    stock: 12,
    rating: 4.5,
    highlights: [
      "Fitness and activity tracking",
      "Smartphone notifications",
      "Modern lightweight design",
    ],
    delivery: {
      fee: 7,
      time: "2 to 4 days",
      area: "All of Tunisia",
      returns: "7-day returns",
    },
    plans: [
      { months: 3, interest: 0.03 },
      { months: 6, interest: 0.06 },
      { months: 12, interest: 0.12 },
    ],
  },
  {
    id: 3,
    shopId: 2,
    name: "Classic White Sneakers",
    description: "Everyday sneakers with a comfortable fit and minimalist design.",
    price: 149.000,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    stock: 18,
    rating: 4.7,
    highlights: [
      "Comfortable everyday fit",
      "Minimalist design",
      "Durable construction",
    ],
    delivery: {
      fee: 7,
      time: "2 to 4 days",
      area: "All of Tunisia",
      returns: "7-day returns",
    },
    plans: [
      { months: 3, interest: 0.03 },
      { months: 6, interest: 0.06 },
      { months: 12, interest: 0.12 },
    ],
  },
  {
    id: 4,
    shopId: 2,
    name: "Casual Cotton T-Shirt",
    description: "Soft cotton t-shirt suitable for everyday outfits.",
    price: 39.900,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    stock: 35,
    rating: 4.3,
    highlights: [
      "Soft cotton fabric",
      "Comfortable everyday wear",
      "Easy to style",
    ],
    delivery: {
      fee: 7,
      time: "2 to 4 days",
      area: "All of Tunisia",
      returns: "7-day returns",
    },
    plans: [
      { months: 3, interest: 0.03 },
      { months: 6, interest: 0.06 },
      { months: 12, interest: 0.12 },
    ],
  },
  {
    id: 5,
    shopId: 3,
    name: "Organic Olive Oil",
    description: "Extra virgin olive oil, perfect for cooking and salads.",
    price: 32.500,
    category: "Groceries",
    image: null,
    stock: 40,
    rating: 4.9,
    highlights: [
      "Extra virgin olive oil",
      "Rich natural flavor",
      "Ideal for cooking and salads",
    ],
    delivery: {
      fee: 5,
      time: "1 to 3 days",
      area: "All of Tunisia",
      returns: "Returns accepted for damaged products",
    },
    plans: [
      { months: 3, interest: 0.03 },
    ],
  },
  {
    id: 6,
    shopId: 3,
    name: "Premium Coffee Beans",
    description: "Freshly roasted coffee beans with a rich aroma.",
    price: 27.900,
    category: "Groceries",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600",
    stock: 20,
    rating: 4.6,
    highlights: [
      "Freshly roasted beans",
      "Rich coffee aroma",
      "Perfect for daily brewing",
    ],
    delivery: {
      fee: 5,
      time: "1 to 3 days",
      area: "All of Tunisia",
      returns: "Returns accepted for damaged products",
    },
    plans: [
      { months: 3, interest: 0.03 },
    ],
  },
  {
    id: 7,
    shopId: 4,
    name: "Daily Face Moisturizer",
    description: "Lightweight moisturizer for everyday skincare.",
    price: 45.000,
    category: "Beauty",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
    stock: 15,
    rating: 4.4,
    highlights: [
      "Lightweight formula",
      "Suitable for daily skincare",
      "Easy to apply",
    ],
    delivery: {
      fee: 6,
      time: "2 to 4 days",
      area: "All of Tunisia",
      returns: "7-day returns for unopened products",
    },
    plans: [
      { months: 3, interest: 0.03 },
    ],
  },
  {
    id: 8,
    shopId: 4,
    name: "Perfume Gift Set",
    description: "Elegant fragrance gift set for special occasions.",
    price: 99.900,
    category: "Beauty",
    image: null,
    stock: 8,
    rating: 4.8,
    highlights: [
      "Elegant fragrance collection",
      "Ideal for gifting",
      "Premium presentation",
    ],
    delivery: {
      fee: 6,
      time: "2 to 4 days",
      area: "All of Tunisia",
      returns: "7-day returns for unopened products",
    },
    plans: [
      { months: 3, interest: 0.03 },
      { months: 6, interest: 0.06 },
    ],
  },
  {
    id: 9,
    shopId: 5,
    name: "Ceramic Coffee Mug",
    description: "Minimalist ceramic mug for your morning coffee.",
    price: 19.900,
    category: "Home",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600",
    stock: 30,
    rating: 4.2,
    highlights: [
      "Minimalist ceramic design",
      "Suitable for hot drinks",
      "Perfect for everyday use",
    ],
    delivery: {
      fee: 6,
      time: "2 to 4 days",
      area: "All of Tunisia",
      returns: "7-day returns",
    },
    plans: [
      { months: 3, interest: 0.03 },
    ],
  },
  {
    id: 10,
    shopId: 5,
    name: "Modern Table Lamp",
    description: "Contemporary bedside lamp with a warm ambient glow.",
    price: 79.900,
    category: "Home",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
    stock: 11,
    rating: 4.6,
    highlights: [
      "Modern contemporary design",
      "Warm ambient lighting",
      "Ideal for bedrooms and desks",
    ],
    delivery: {
      fee: 6,
      time: "2 to 4 days",
      area: "All of Tunisia",
      returns: "7-day returns",
    },
    plans: [
      { months: 3, interest: 0.03 },
      { months: 6, interest: 0.06 },
    ],
  },
];
