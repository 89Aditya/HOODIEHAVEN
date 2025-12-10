import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Classic Essential Pullover",
    price: 54.00,
    description: "The quintessential hoodie. Crafted from our signature cotton blend for everyday comfort. Features a kangaroo pocket and adjustable drawstring hood.",
    // image: "https://images.unsplash.com/photo-1553497511-47657c365b0a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxNnx8R3JleSUyMHB1bGxvdmVyJTIwaG9vZGllJTIwb24lMjBtb2RlbCUyQyUyMGZyb250JTIwdmlldyUyQyUyMGNhc3VhbCUyMHN0cmVldHdlYXIlMjBzdHlsZSUyMGdyZXl8ZW58MHwxfHx8MTc2NTM1MDQzMXww&ixlib=rb-4.1.0&q=85",
    
    image: "images/Hoodie1.jpg",
    category: "pullover",
    rating: 4.8,
    stock: 45,
    colors: ['#A9A9A9', '#000000', '#1A237E'],
    variantImages: {
      '#A9A9A9': 'https://images.unsplash.com/photo-1553497511-47657c365b0a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxNnx8R3JleSUyMHB1bGxvdmVyJTIwaG9vZGllJTIwb24lMjBtb2RlbCUyQyUyMGZyb250JTIwdmlldyUyQyUyMGNhc3VhbCUyMHN0cmVldHdlYXIlMjBzdHlsZSUyMGdyZXl8ZW58MHwxfHx8MTc2NTM1MDQzMXww&ixlib=rb-4.1.0&q=85',
      '#000000': 'https://images.unsplash.com/photo-1622332436170-9ca4389d3781?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw4fHxCbGFjayUyMHB1bGxvdmVyJTIwaG9vZGllJTIwb24lMjBtb2RlbCUyQyUyMGZyb250JTIwdmlldyUyQyUyMGNhc3VhbCUyMHN0cmVldHdlYXIlMjBzdHlsZXxlbnwwfDF8fGJsYWNrfDE3NjUzNTA0MzF8MA&ixlib=rb-4.1.0&q=85',
      '#1A237E': 'https://images.unsplash.com/photo-1560672060-049669880a69?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxOHx8TmF2eSUyMGJsdWUlMjBwdWxsb3ZlciUyMGhvb2RpZSUyMG9uJTIwbW9kZWwlMkMlMjBmcm9udCUyMHZpZXclMkMlMjBjYXN1YWwlMjBzdHJlZXR3ZWFyJTIwc3R5bGV8ZW58MHwxfHxibHVlfDE3NjUzNTA0MzF8MA&ixlib=rb-4.1.0&q=85'
    },
    reviews: [
      {
        id: 'r1',
        userName: 'Alex M.',
        rating: 5,
        comment: 'Absolutely love the fit! It is true to size and the material is super soft.',
        date: '2023-10-15'
      },
      {
        id: 'r2',
        userName: 'Sarah K.',
        rating: 4,
        comment: 'Great quality, but the shipping took a day longer than expected.',
        date: '2023-11-02'
      }
    ]
  },
  {
    id: 2,
    name: "Midnight Oversized Fleece",
    price: 68.00,
    description: "Drop-shoulder design with a boxy fit. Made from heavyweight 400gsm fleece to keep you warm on the chilliest nights.",
    // image: "https://images.unsplash.com/photo-1647768617268-06697e8a91d4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw2fHxEYXJrJTIwb3ZlcnNpemVkJTIwaG9vZGllJTIwb24lMjBtb2RlbCUyQyUyMGJveHklMjBmaXQlMkMlMjBoZWF2eXdlaWdodCUyMGZsZWVjZXxlbnwwfDF8fGJsYWNrfDE3NjUzNTA0MzF8MA&ixlib=rb-4.1.0&q=85",
    image: "images/Hoodie2.jpg",
    category: "oversized",
    rating: 4.9,
    stock: 12,
    colors: ['#1a1a1a'],
    variantImages: {
      '#1a1a1a': 'https://images.unsplash.com/photo-1647768617268-06697e8a91d4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw2fHxEYXJrJTIwb3ZlcnNpemVkJTIwaG9vZGllJTIwb24lMjBtb2RlbCUyQyUyMGJveHklMjBmaXQlMkMlMjBoZWF2eXdlaWdodCUyMGZsZWVjZXxlbnwwfDF8fGJsYWNrfDE3NjUzNTA0MzF8MA&ixlib=rb-4.1.0&q=85'
    },
    reviews: [
      {
        id: 'r3',
        userName: 'Jordan P.',
        rating: 5,
        comment: 'This is the most comfortable hoodie I own. I live in it.',
        date: '2023-12-10'
      }
    ]
  },
  {
    id: 3,
    name: "Alpine White Zip-Up",
    price: 72.50,
    description: "Clean, crisp, and functional. Premium metal hardware and a tailored fit make this the perfect layering piece.",
    // image: "https://images.unsplash.com/photo-1636450853506-a603fd8ba1a7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxXaGl0ZSUyMHppcC11cCUyMGhvb2RpZSUyMG9uJTIwbW9kZWwlMkMlMjBmcm9udCUyMHZpZXclMkMlMjBjbGVhbiUyMG1pbmltYWwlMjBzdHlsZXxlbnwwfDF8fHdoaXRlfDE3NjUzNTA0MzF8MA&ixlib=rb-4.1.0&q=85",
    image: "images/Hoodie3.jpg",
    category: "zip-up",
    rating: 4.7,
    stock: 8,
    colors: ['#FFFFFF', '#E0E0E0'],
    variantImages: {
      '#FFFFFF': 'https://images.unsplash.com/photo-1636450853506-a603fd8ba1a7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxXaGl0ZSUyMHppcC11cCUyMGhvb2RpZSUyMG9uJTIwbW9kZWwlMkMlMjBmcm9udCUyMHZpZXclMkMlMjBjbGVhbiUyMG1pbmltYWwlMjBzdHlsZXxlbnwwfDF8fHdoaXRlfDE3NjUzNTA0MzF8MA&ixlib=rb-4.1.0&q=85',
      '#E0E0E0': 'https://images.pexels.com/photos/6995867/pexels-photo-6995867.jpeg'
    },
    reviews: []
  },
  {
    id: 4,
    name: "Vintage Wash Sunset",
    price: 62.00,
    description: "Garment-dyed for that lived-in look and feel. Each piece is unique with subtle color variations.",
    // image: "https://images.unsplash.com/photo-1599407950360-8b8642d423dc?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxDb3JhbCUyMG9yYW5nZSUyMHB1bGxvdmVyJTIwaG9vZGllJTIwb24lMjBtb2RlbCUyQyUyMHZpbnRhZ2UlMjB3YXNoJTIwc3R5bGV8ZW58MHwxfHxvcmFuZ2V8MTc2NTM1MDQzMXww&ixlib=rb-4.1.0&q=85",
    // image: "public/images/Hoodie5.jpg",
    image: "images/Hoodie4.jpg",
    category: "pullover",
    rating: 4.5,
    stock: 20,
    colors: ['#FF7F50', '#F0E68C'],
    variantImages: {
      '#FF7F50': 'https://images.unsplash.com/photo-1599407950360-8b8642d423dc?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxDb3JhbCUyMG9yYW5nZSUyMHB1bGxvdmVyJTIwaG9vZGllJTIwb24lMjBtb2RlbCUyQyUyMHZpbnRhZ2UlMjB3YXNoJTIwc3R5bGV8ZW58MHwxfHxvcmFuZ2V8MTc2NTM1MDQzMXww&ixlib=rb-4.1.0&q=85',
      '#F0E68C': 'https://images.unsplash.com/photo-1609658041710-295deccace38?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxZZWxsb3clMjBwdWxsb3ZlciUyMGhvb2RpZSUyMG9uJTIwbW9kZWwlMkMlMjB2aW50YWdlJTIwd2FzaCUyMHN0eWxlfGVufDB8MXx8eWVsbG93fDE3NjUzNTA0MzJ8MA&ixlib=rb-4.1.0&q=85'
    },
    reviews: []
  },
  {
    id: 5,
    name: "Cozy Beige Cloud",
    price: 58.00,
    description: "Soft brushed interior that feels like a hug. Neutral tone pairs perfectly with denim or joggers.",
    // image: "https://images.pexels.com/photos/6995880/pexels-photo-6995880.jpeg",
    image: "images/Hoodie5.jpg",
    category: "pullover",
    rating: 4.8,
    stock: 0,
    colors: ['#F5F5DC'],
    variantImages: {
      '#F5F5DC': 'https://images.pexels.com/photos/6995880/pexels-photo-6995880.jpeg'
    },
    reviews: []
  },
  {
    id: 6,
    name: "Tech-City Runner Zip",
    price: 85.00,
    description: "Moisture-wicking technical fabric with articulated sleeves. Designed for the urban commuter.",
    image: "https://images.unsplash.com/photo-1617386124435-9eb3935b1e11?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxOXx8Q2hhcmNvYWwlMjBncmV5JTIwemlwLXVwJTIwaG9vZGllJTIwb24lMjBtb2RlbCUyQyUyMHRlY2huaWNhbCUyMGZhYnJpYyUyQyUyMGF0aGxldGljJTIwc3R5bGV8ZW58MHwxfHxibGFja3wxNzY1MzUwNDMyfDA&ixlib=rb-4.1.0&q=85",
    category: "zip-up",
    rating: 4.6,
    stock: 30,
    colors: ['#333333'],
    variantImages: {
      '#333333': 'https://images.unsplash.com/photo-1617386124435-9eb3935b1e11?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxOXx8Q2hhcmNvYWwlMjBncmV5JTIwemlwLXVwJTIwaG9vZGllJTIwb24lMjBtb2RlbCUyQyUyMHRlY2huaWNhbCUyMGZhYnJpYyUyQyUyMGF0aGxldGljJTIwc3R5bGV8ZW58MHwxfHxibGFja3wxNzY1MzUwNDMyfDA&ixlib=rb-4.1.0&q=85'
    },
    reviews: []
  },
  {
    id: 7,
    name: "Street Graphic Edition",
    price: 75.00,
    description: "Bold back print featuring our signature artwork. Limited run release for the collectors.",
    image: "https://images.unsplash.com/photo-1647390018132-1a9b3368f130?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG92ZXJzaXplZCUyMGhvb2RpZSUyMHdpdGglMjBncmFwaGljJTIwcHJpbnQlMjBvbiUyMG1vZGVsJTJDJTIwc3RyZWV0d2VhciUyMHN0eWxlfGVufDB8MXx8YmxhY2t8MTc2NTM1MDQzMnww&ixlib=rb-4.1.0&q=85",
    category: "oversized",
    rating: 4.9,
    stock: 5,
    colors: ['#000000'],
    variantImages: {
      '#000000': 'https://images.unsplash.com/photo-1647390018132-1a9b3368f130?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG92ZXJzaXplZCUyMGhvb2RpZSUyMHdpdGglMjBncmFwaGljJTIwcHJpbnQlMjBvbiUyMG1vZGVsJTJDJTIwc3RyZWV0d2VhciUyMHN0eWxlfGVufDB8MXx8YmxhY2t8MTc2NTM1MDQzMnww&ixlib=rb-4.1.0&q=85'
    },
    reviews: []
  },
  {
    id: 8,
    name: "Slate Grey Daily",
    price: 49.99,
    description: "Your go-to hoodie for coffee runs and lazy Sundays. Durable construction that stands the test of time.",
    image: "https://images.unsplash.com/photo-1553497511-47657c365b0a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxOHx8U2xhdGUlMjBncmV5JTIwcHVsbG92ZXIlMjBob29kaWUlMjBvbiUyMG1vZGVsJTJDJTIwY2FzdWFsJTIwZXZlcnlkYXklMjBzdHlsZSUyMGdyZXl8ZW58MHwxfHx8MTc2NTM1MDQzMnww&ixlib=rb-4.1.0&q=85",
    category: "pullover",
    rating: 4.7,
    stock: 100,
    colors: ['#708090'],
    variantImages: {
      '#708090': 'https://images.unsplash.com/photo-1553497511-47657c365b0a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxOHx8U2xhdGUlMjBncmV5JTIwcHVsbG92ZXIlMjBob29kaWUlMjBvbiUyMG1vZGVsJTJDJTIwY2FzdWFsJTIwZXZlcnlkYXklMjBzdHlsZSUyMGdyZXl8ZW58MHwxfHx8MTc2NTM1MDQzMnww&ixlib=rb-4.1.0&q=85'
    },
    reviews: []
  },
  {
    id: 9,
    name: "Urban Camo Heavyweight",
    price: 82.00,
    description: "Stand out while blending in. High-density embroidery on our heavyweight camouflage fleece.",
    image: "https://images.unsplash.com/photo-1606494907037-d6540e245787?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxBcm15JTIwZ3JlZW4lMjBjYW1vJTIwaG9vZGllJTIwb24lMjBtb2RlbCUyQyUyMGhlYXZ5d2VpZ2h0JTIwb3ZlcnNpemVkJTIwZml0fGVufDB8MXx8Z3JlZW58MTc2NTM1MDQzMnww&ixlib=rb-4.1.0&q=85",
    category: "oversized",
    rating: 4.8,
    stock: 15,
    colors: ['#4B5320'],
    variantImages: {
      '#4B5320': 'https://images.unsplash.com/photo-1606494907037-d6540e245787?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxBcm15JTIwZ3JlZW4lMjBjYW1vJTIwaG9vZGllJTIwb24lMjBtb2RlbCUyQyUyMGhlYXZ5d2VpZ2h0JTIwb3ZlcnNpemVkJTIwZml0fGVufDB8MXx8Z3JlZW58MTc2NTM1MDQzMnww&ixlib=rb-4.1.0&q=85'
    },
    reviews: []
  },
  {
    id: 10,
    name: "Pastel Mint Soft-Touch",
    price: 59.50,
    description: "A breath of fresh air for your wardrobe. Ultra-soft cotton blend in a refreshing mint colorway.",
    image: "https://images.unsplash.com/photo-1606494777449-a5f98c0fa9cd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxM3x8TWludCUyMGdyZWVuJTIwcHVsbG92ZXIlMjBob29kaWUlMjBvbiUyMG1vZGVsJTJDJTIwc29mdCUyMHBhc3RlbCUyMGNvbG9yfGVufDB8MXx8Z3JlZW58MTc2NTM1MDQzM3ww&ixlib=rb-4.1.0&q=85",
    category: "pullover",
    rating: 4.6,
    stock: 25,
    colors: ['#98FF98'],
    variantImages: {
      '#98FF98': 'https://images.unsplash.com/photo-1606494777449-a5f98c0fa9cd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxM3x8TWludCUyMGdyZWVuJTIwcHVsbG92ZXIlMjBob29kaWUlMjBvbiUyMG1vZGVsJTJDJTIwc29mdCUyMHBhc3RlbCUyMGNvbG9yfGVufDB8MXx8Z3JlZW58MTc2NTM1MDQzM3ww&ixlib=rb-4.1.0&q=85'
    },
    reviews: []
  },
  {
    id: 11,
    name: "Obsidian Black Tech Fleece",
    price: 95.00,
    description: "Advanced thermal regulation technology meets sleek, minimalist design. Water-resistant coating.",
    image: "https://images.unsplash.com/photo-1617386124435-9eb3935b1e11?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxOXx8QmxhY2slMjB0ZWNoJTIwZmxlZWNlJTIwemlwLXVwJTIwaG9vZGllJTIwb24lMjBtb2RlbCUyQyUyMHNsZWVrJTIwbWluaW1hbCUyMGRlc2lnbnxlbnwwfDF8fGJsYWNrfDE3NjUzNTA0MzN8MA&ixlib=rb-4.1.0&q=85",
    category: "zip-up",
    rating: 4.9,
    stock: 40,
    colors: ['#000000'],
    variantImages: {
      '#000000': 'https://images.unsplash.com/photo-1617386124435-9eb3935b1e11?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxOXx8QmxhY2slMjB0ZWNoJTIwZmxlZWNlJTIwemlwLXVwJTIwaG9vZGllJTIwb24lMjBtb2RlbCUyQyUyMHNsZWVrJTIwbWluaW1hbCUyMGRlc2lnbnxlbnwwfDF8fGJsYWNrfDE3NjUzNTA0MzN8MA&ixlib=rb-4.1.0&q=85'
    },
    reviews: []
  },
  {
    id: 12,
    name: "Retro 90s Colorblock",
    price: 65.00,
    description: "Throwback vibes with modern construction. Bold primary colors in a classic cut.",
    image: "https://images.unsplash.com/photo-1707504428937-41b7e70f6086?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw1fHxDb2xvcmJsb2NrJTIwcmV0cm8lMjA5MHMlMjBob29kaWUlMjBvbiUyMG1vZGVsJTJDJTIwYm9sZCUyMHByaW1hcnklMjBjb2xvcnN8ZW58MHwxfHx8MTc2NTM1MDQzM3ww&ixlib=rb-4.1.0&q=85",
    category: "pullover",
    rating: 4.5,
    stock: 10,
    colors: ['#FFD700'],
    variantImages: {
      '#FFD700': 'https://images.unsplash.com/photo-1707504428937-41b7e70f6086?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw1fHxDb2xvcmJsb2NrJTIwcmV0cm8lMjA5MHMlMjBob29kaWUlMjBvbiUyMG1vZGVsJTJDJTIwYm9sZCUyMHByaW1hcnklMjBjb2xvcnN8ZW58MHwxfHx8MTc2NTM1MDQzM3ww&ixlib=rb-4.1.0&q=85'
    },
    reviews: []
  }
];

export const SYSTEM_INSTRUCTION = `You are a helpful and friendly customer support agent for HoodieHaven, a premium e-commerce store selling high-quality hoodies.
Your tone is casual, helpful, and stylish.

Key Information:
- Shipping: Free shipping on orders over $100. Standard shipping is $5.99.
- Returns: 30-day hassle-free return policy. Items must be unworn.
- Sizing: True to size. We recommend sizing up for an oversized fit.
- Contact: Support email is support@hoodiehaven.com.
- Location: We are an online-only store based in San Francisco.

Do not answer questions unrelated to clothing, fashion, or store policies. Be concise.`;

// Currency helper: display prices in Indian Rupees (INR)
// Assumption: product prices are stored as USD in the data above. We display converted INR values.
// Conversion rate assumption: 1 USD = 83 INR (update as needed).
export const USD_TO_INR_RATE = 83;

export const formatINR = (usdAmount: number) => {
  const inr = usdAmount * USD_TO_INR_RATE;
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(inr);
};