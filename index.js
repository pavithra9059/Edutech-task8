const express = require("express");
const fs = require("fs");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(express.json());

// Read products
function getProducts() {
  const data = fs.readFileSync("./products.json", "utf8");
  return JSON.parse(data);
}

// 🌈 HOME PAGE (AESTHETIC UI)
app.get("/", (req, res) => {
  const products = getProducts();

  res.send(`
<!DOCTYPE html>
<html>
<head>
<title>AURA API</title>

<style>
body{
margin:0;
height:100vh;
display:flex;
justify-content:center;
align-items:center;
font-family:Arial;
background:linear-gradient(135deg,#0f172a,#1e1b4b,#312e81);
color:white;
}

.card{
text-align:center;
padding:40px;
border-radius:20px;
background:rgba(255,255,255,0.08);
backdrop-filter:blur(15px);
box-shadow:0 0 40px rgba(99,102,241,0.6);
animation:float 3s ease-in-out infinite;
}

h1{
color:#a78bfa;
text-shadow:0 0 20px #a78bfa;
}

.btn{
display:inline-block;
margin-top:15px;
padding:10px 20px;
border-radius:25px;
background:linear-gradient(90deg,#6366f1,#a855f7);
color:white;
text-decoration:none;
}

@keyframes float{
0%{transform:translateY(0px);}
50%{transform:translateY(-10px);}
100%{transform:translateY(0px);}
}
</style>

</head>

<body>

<div class="card">
<h1>🌌 AURA PRODUCT API</h1>
<p>Backend Running Successfully 🚀</p>

<p>Products: ${products.length}</p>

<a class="btn" href="/products">View API</a>
</div>

</body>
</html>
  `);
});

// 📦 GET ALL PRODUCTS
app.get("/products", (req, res) => {
  const products = getProducts();
  res.json({
    success: true,
    count: products.length,
    data: products
  });
});

// 🔍 GET PRODUCT BY ID
app.get("/products/:id", (req, res) => {
  const products = getProducts();

  const product = products.find(
    p => p.id == req.params.id
  );

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found ❌"
    });
  }

  res.json({
    success: true,
    data: product
  });
});

// 🚀 SERVER START
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🌈 AURA API running on ${PORT}`);
});
