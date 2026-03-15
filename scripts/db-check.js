const mongoose = require("mongoose");
require("dotenv").config();

async function main() {
  const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/NNPTUD-C3";
  const timeoutMs = Number(process.env.DB_TIMEOUT_MS || 3000);

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: timeoutMs });
    console.log("CONNECTED:", mongoose.connection.name);

    const ping = await mongoose.connection.db.admin().ping();
    console.log("PING:", ping);

    const Product = require("../schemas/products");
    const Category = require("../schemas/categories");

    const [productCount, categoryCount] = await Promise.all([
      Product.countDocuments({}),
      Category.countDocuments({}),
    ]);

    console.log("product count =", productCount);
    console.log("category count =", categoryCount);

    await mongoose.disconnect();
    process.exit(0);
  } catch (e) {
    console.error("DB_CHECK_FAILED:", e.message);
    try {
      await mongoose.disconnect();
    } catch {}
    process.exit(1);
  }
}

main();

