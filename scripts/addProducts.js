const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");

// 1. Load MONGO_URL from .env.local
const envPath = path.join(__dirname, "../.env.local");
let mongoUrl = process.env.MONGO_URL;

if (!mongoUrl && fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, "utf-8");
  const match = envContent.match(/MONGO_URL\s*=\s*["']?([^"'\r\n]+)["']?/);
  if (match) {
    mongoUrl = match[1];
  }
}

if (!mongoUrl) {
  console.error("Error: MONGO_URL is not defined in process.env or .env.local");
  process.exit(1);
}

// 2. Define Product Schema
const ProductSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    thumbnail: { type: String, required: true },
    category: { type: String, required: true },
    rating: { type: Number, required: true },
    brand: { type: String },
    stock: { type: Number },
    discountPercentage: { type: Number },
  },
  {
    timestamps: true,
    collection: "products",
  }
);

const Product = mongoose.models.Product || mongoose.model("Product", ProductSchema);

// 3. Define 10 high-quality sample products
const sampleProducts = [
  {
    title: "iPhone 15 Pro Max",
    price: 1199.99,
    description: "Experience the titanium build, custom action button, and the state-of-the-art A17 Pro chip for outstanding gaming and camera zoom capabilities.",
    thumbnail: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=800",
    category: "smartphones",
    rating: 4.8,
    brand: "Apple",
    stock: 45,
    discountPercentage: 5.5,
  },
  {
    title: "Samsung Galaxy S24 Ultra",
    price: 1299.99,
    description: "Unlocked Android smartphone with Galaxy AI capabilities, a built-in S Pen, a massive 200MP camera, and a titanium frame for extreme durability.",
    thumbnail: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=800",
    category: "smartphones",
    rating: 4.9,
    brand: "Samsung",
    stock: 30,
    discountPercentage: 8.0,
  },
  {
    title: "MacBook Pro 16\" M3 Max",
    price: 2499.00,
    description: "Liquid Retina XDR display, up to 36GB of unified memory, and the powerful M3 Max chip designed for video editors, software developers, and creatives.",
    thumbnail: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800",
    category: "laptops",
    rating: 4.9,
    brand: "Apple",
    stock: 15,
    discountPercentage: 10.0,
  },
  {
    title: "Sony WH-1000XM5 Headphones",
    price: 398.00,
    description: "Industry-leading active noise canceling wireless over-ear headphones with auto-optimizer settings, hands-free calling, and up to 30 hours of battery life.",
    thumbnail: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800",
    category: "electronics",
    rating: 4.7,
    brand: "Sony",
    stock: 60,
    discountPercentage: 15.0,
  },
  {
    title: "Dell XPS 15 Laptop",
    price: 1799.99,
    description: "Stunning 15.6-inch OLED touchscreen display, packing Intel Core i9 processors, NVIDIA GeForce graphics, and premium carbon fiber deck materials.",
    thumbnail: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=800",
    category: "laptops",
    rating: 4.6,
    brand: "Dell",
    stock: 20,
    discountPercentage: 12.0,
  },
  {
    title: "Premium Oud Intense Fragrance",
    price: 185.00,
    description: "An elegant, smoky blend of pure agarwood, sandalwood, and spices. Long-lasting luxury perfume ideal for evening wear.",
    thumbnail: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=800",
    category: "fragrances",
    rating: 4.5,
    brand: "HassanScents",
    stock: 50,
    discountPercentage: 18.0,
  },
  {
    title: "Wireless Ergonomic Keyboard",
    price: 89.99,
    description: "Split-key layout and cushioned wrist rest to promote natural typing posture and reduce wrist strain. Multi-device Bluetooth connectivity.",
    thumbnail: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=800",
    category: "accessories",
    rating: 4.4,
    brand: "Logitech",
    stock: 120,
    discountPercentage: 5.0,
  },
  {
    title: "Ultra-Wide Curved Gaming Monitor",
    price: 449.99,
    description: "34-inch curved screen featuring a rapid 144Hz refresh rate, HDR400 display quality, and AMD FreeSync for tear-free gaming performance.",
    thumbnail: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800",
    category: "electronics",
    rating: 4.7,
    brand: "LG",
    stock: 25,
    discountPercentage: 10.0,
  },
  {
    title: "Chanel No. 5 Eau de Parfum",
    price: 145.00,
    description: "The classic and timeless floral aldehyde signature scent that defines femininity. Sealed in an elegant signature glass spray bottle.",
    thumbnail: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800",
    category: "fragrances",
    rating: 4.8,
    brand: "Chanel",
    stock: 40,
    discountPercentage: 0.0,
  },
  {
    title: "Portable Power Bank 20000mAh",
    price: 49.99,
    description: "High-capacity external battery pack equipped with dual USB-C Power Delivery ports to fast-charge tablets, phones, and accessories.",
    thumbnail: "https://images.unsplash.com/photo-1609592424085-f6df460144f8?auto=format&fit=crop&q=80&w=800",
    category: "accessories",
    rating: 4.3,
    brand: "Anker",
    stock: 200,
    discountPercentage: 20.0,
  }
];

async function seedProducts() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(mongoUrl);
    console.log("Connected successfully.");

    console.log("Clearing existing products in database...");
    await Product.deleteMany({});

    console.log("Inserting 10 sample products...");
    const result = await Product.insertMany(sampleProducts);
    console.log(`Successfully seeded ${result.length} products:`);
    
    result.forEach((item, index) => {
      console.log(`  ${index + 1}. [${item.category}] ${item.title} - $${item.price}`);
    });

  } catch (error) {
    console.error("Database operation failed:", error);
  } finally {
    await mongoose.connection.close();
    console.log("MongoDB connection closed.");
  }
}

seedProducts();
