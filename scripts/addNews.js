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

// 2. Define Schema & Model (defining inline to avoid ESM/TS import issues in standalone script)
const NewsSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
  },
  {
    timestamps: true,
    collection: "news", // matches Mongoose pluralization of News
  }
);

const News = mongoose.models.News || mongoose.model("News", NewsSchema);

// Sample news items to add
const sampleNews = [
  {
    title: "⚡ Flash Sale: 20% Off All Sports Items!",
    content: "Gear up for summer! Use code SUMMER20 at checkout to get an extra 20% off our entire catalog of sports accessories.",
  },
  {
    title: "🚚 Free Shipping Worldwide!",
    content: "Enjoy free shipping on all orders above $50 starting this weekend. No promo code needed, discount applied automatically.",
  },
  {
    title: "🆕 New Collection Arrived!",
    content: "We have just added a premium lineup of smart watches and high-end accessories. Check out the catalog to explore.",
  },
  {
    title: "🌟 Customer Loyalty Rewards",
    content: "Earn double points on every purchase made this week. Redeem points for exclusive discounts and free gifts.",
  }
];

async function seedNews() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(mongoUrl);
    console.log("Connected successfully.");

    // Delete existing news to prevent cluttering, or just insert new ones
    console.log("Clearing existing news...");
    await News.deleteMany({});

    console.log("Inserting sample news...");
    const result = await News.insertMany(sampleNews);
    console.log(`Successfully added ${result.length} news items:`);
    
    result.forEach((item, index) => {
      console.log(`  ${index + 1}. [${item.title}]`);
    });

  } catch (error) {
    console.error("Database operation failed:", error);
  } finally {
    await mongoose.connection.close();
    console.log("MongoDB connection closed.");
  }
}

seedNews();
