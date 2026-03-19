// DATABASE PRODUK (manual dulu)

document.getElementById("product-number").innerText = id;
document.getElementById("product-total").innerText = `OUT OF ${product.total}`;
document.getElementById("product-collection").innerText = product.collection;
const products = {
  "001": { total: 50, collection: "Satin Label Drop 01" },
  "002": { total: 50, collection: "Satin Label Drop 01" },
  "003": { total: 50, collection: "Satin Label Drop 01" },
};

// Ambil ID dari URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// Ambil data produk
const product = products[id];

// Validasi
if (product) {
  document.getElementById("product-id").innerText =
    `Product ID: ${id} / ${product.total}`;

  document.getElementById("product-collection").innerText =
    `Collection: ${product.collection}`;

  document.getElementById("product-status").innerText =
    "Status: Authentic UCB Product";
} else {
  document.body.innerHTML = `
    <h1>INVALID PRODUCT</h1>
    <p>Produk tidak terdaftar</p>
  `;
}
