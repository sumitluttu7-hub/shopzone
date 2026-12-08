const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 1499,
    category: "Electronics",
    rating: 4.5,
    reviewCount: 128,
    description: "Enjoy clear sound and comfortable listening with these wireless headphones.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 1999,
    category: "Electronics",
    rating: 4.3,
    reviewCount: 95,
    description: "A stylish smartwatch for everyday use, activity tracking and notifications.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 3,
    name: "Running Shoes",
    price: 2499,
    category: "Fashion",
    rating: 4.6,
    reviewCount: 210,
    description: "Comfortable running shoes designed for everyday movement and exercise.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 4,
    name: "Classic Backpack",
    price: 999,
    category: "Fashion",
    rating: 4.2,
    reviewCount: 75,
    description: "A practical backpack with a simple design for college and daily travel.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    price: 1299,
    category: "Electronics",
    rating: 4.4,
    reviewCount: 110,
    description: "Enjoy your favorite music with this compact Bluetooth speaker.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500"
  },
  {
    id: 6,
    name: "Sunglasses",
    price: 799,
    category: "Fashion",
    rating: 4.1,
    reviewCount: 64,
    description: "Modern sunglasses with a stylish design for everyday outfits.",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
  },
  {
    id: 7,
    name: "Laptop",
    price: 45999,
    category: "Electronics",
    rating: 4.7,
    reviewCount: 185,
    description: "A versatile laptop suitable for work, study and everyday computing.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
  },
  {
    id: 8,
    name: "Men's Jacket",
    price: 1899,
    category: "Fashion",
    rating: 4.3,
    reviewCount: 88,
    description: "A versatile jacket that adds a stylish touch to casual outfits.",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"
  },
  {
    id: 9,
    name: "Digital Camera",
    price: 25999,
    category: "Electronics",
    rating: 4.8,
    reviewCount: 142,
    description: "Capture memorable moments with this digital camera.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
  },
  {
    id: 10,
    name: "Sports Shoes",
    price: 1799,
    category: "Fashion",
    rating: 4.4,
    reviewCount: 102,
    description: "Lightweight sports shoes designed for comfort and daily activities.",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500"
  },
  {
    id: 11,
    name: "Gaming Headset",
    price: 2199,
    category: "Electronics",
    rating: 4.5,
    reviewCount: 156,
    description: "A comfortable gaming headset for immersive audio experiences.",
    image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=500"
  },
  {
    id: 12,
    name: "Travel Backpack",
    price: 1499,
    category: "Fashion",
    rating: 4.3,
    reviewCount: 91,
    description: "A spacious backpack for travel, outings and everyday essentials.",
    image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=500"
  },
  {
    id: 13,
    name: "Wireless Keyboard",
    price: 1199,
    category: "Electronics",
    rating: 4.4,
    reviewCount: 73,
    description: "A clean and comfortable wireless keyboard for your workspace.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500"
  },
  {
    id: 14,
    name: "Tablet",
    price: 18999,
    category: "Electronics",
    rating: 4.6,
    reviewCount: 119,
    description: "A versatile tablet for entertainment, reading and everyday tasks.",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500"
  },
  {
    id: 15,
    name: "Casual Hoodie",
    price: 1299,
    category: "Fashion",
    rating: 4.2,
    reviewCount: 82,
    description: "A comfortable casual hoodie for relaxed everyday styling.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500"
  },
  {
    id: 16,
    name: "Premium Wallet",
    price: 699,
    category: "Fashion",
    rating: 4.1,
    reviewCount: 58,
    description: "A compact wallet with a classic design for everyday use.",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500"
  },
  {
    id: 17,
    name: "Power Bank",
    price: 999,
    category: "Electronics",
    rating: 4.3,
    reviewCount: 97,
    description: "A portable power bank to help keep your devices charged while travelling.",
    image: "https://images.unsplash.com/photo-1609592806596-b43bada3f3a0?w=500"
  },
  {
    id: 18,
    name: "Desk Lamp",
    price: 899,
    category: "Home & Living",
    rating: 4.4,
    reviewCount: 66,
    description: "A modern desk lamp for your study table or workspace.",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500"
  },
  {
    id: 19,
    name: "Coffee Maker",
    price: 3499,
    category: "Home & Living",
    rating: 4.5,
    reviewCount: 104,
    description: "Make your favorite coffee at home with this stylish coffee maker.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500"
  },
  {
    id: 20,
    name: "Water Bottle",
    price: 499,
    category: "Home & Living",
    rating: 4.2,
    reviewCount: 49,
    description: "A reusable water bottle for daily use, school and travel.",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500"
  }
];

export default products;