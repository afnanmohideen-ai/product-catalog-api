const express = require("express");
const app = express();
const path = require("path");

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 45000, inStock: true },
  { id: 2, name: "Office Chair", category: "Furniture", price: 8000, inStock: false },
  { id: 3, name: "Headphones", category: "Accessories", price: 2000, inStock: true },
  { id: 4, name: "Smartphone", category: "Electronics", price: 25000, inStock: true },
  { id: 5, name: "Table Lamp", category: "Home Decor", price: 1200, inStock: false }
];

app.use(express.static(path.join(__dirname, "public")));

app.get("/products", (req, res) => res.json(products));

app.get("/products/categories", (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json({ categories });
});

app.get("/products/instock", (req, res) => {
  res.json(products.filter(p => p.inStock));
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
