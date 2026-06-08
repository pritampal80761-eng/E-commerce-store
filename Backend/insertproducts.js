const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/ecommerce");

const Product = require("./models/Product");

async function insertData() {
  await Product.insertMany([
    {
      name: "Wireless Headphone",
      price: 999,
      image: "headphone.jpg",
      description: "Best Wireless Headphone"
    },
    {
      name: "Smart Watch",
      price: 1499,
      image: "watch.jpg",
      description: "Smart Watch with Fitness Tracking"
    }
  ]);

  console.log("Products Inserted");
  process.exit();
}

insertData();