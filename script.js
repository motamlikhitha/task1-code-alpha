// Sample product data
const products = [
  { id: 1, name: "T-Shirt", price: 200, image:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcR_6ol_ba_WwMBpIwBy0OvSVihU4K-8yT_yJvJvl2r4VR1jpWrF-umZpgwb6Lh99qQ118bSvyMLf2eovFCPk3O1VgDMj8ygbYeszt4LJELv87NWWAFDphWmRw"},
  { id: 2, name: "Jeans", price: 400, image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRozq555DAcb6qZb08X2yH-aftrmOu_Q6aZdyjATo8tfkGXq8y37O50HMcp-8hLTw3w1GudQRR5qzvLSaL70C1f-JqaqijGPLOkgfihPMcz2rUo4XqIWHzQ7Q" },
  { id: 3, name: "Sneakers", price: 600, image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQohuYbF2K5_9ugiwcKwGC6_n8RpDRNVlpT8C829QKAQNGGFL3R1xrD5Wsdjy7d8UCgjPXPbKXK1PQ1OfRJ1G_4nGeNkH9dBRpP28g-lAFmh2DPNLwCjgzhxQ" },
  { id: 4, name: "Hat", price: 150, image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQrNdQQI568RoMQrdX63IVUQNVV_YphN_iXjBvcYpIGJJKfZsVD7VXyw4WvZoSel4X_i9aBqhWUd0j23WoGkl46kqu4QXMF395k_afF8OJxY_bourf5iZj7" }
];

const productList = document.getElementById("product-list");
const cartBtn = document.getElementById("cart-btn");
const cart = document.getElementById("cart");
const closeCart = document.getElementById("close-cart");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

let cartData = [];

// Display products
function displayProducts() {
  productList.innerHTML = products
    .map(
      (p) => `
      <div class="product">
        <img src="${p.image}" alt="${p.name}" />
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>`
    )
    .join("");
}

// Add product to cart
function addToCart(id) {
  const product = products.find((p) => p.id === id);
  cartData.push(product);
  updateCart();
}

// Update cart display
function updateCart() {
  cartItems.innerHTML = cartData
    .map(
      (item, index) =>
        `<li>${item.name} - $${item.price} 
         <button onclick="removeItem(${index})">❌</button></li>`
    )
    .join("");

  cartCount.textContent = cartData.length;
  const total = cartData.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = `Total: $${total}`;
}

// Remove item from cart
function removeItem(index) {
  cartData.splice(index, 1);
  updateCart();
}

// Toggle cart visibility
cartBtn.onclick = () => (cart.style.display = "block");
closeCart.onclick = () => (cart.style.display = "none");

// Checkout (simple alert)
document.getElementById("checkout-btn").onclick = () => {
  if (cartData.length === 0) {
    alert("Your cart is empty!");
  } else {
    alert("✅ Purchase successful!");
    cartData = [];
    updateCart();
    cart.style.display = "none";
  }
};

// Initialize
displayProducts();
