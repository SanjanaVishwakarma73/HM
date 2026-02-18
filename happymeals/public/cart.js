const mealImages = {
  "Burger": "images/burger.jpg",
  "Pizza": "images/pizza.jpg",
  "Pasta": "images/pasta.jpg",
  "Sandwich": "images/sandwich.jpg"
};

function loadCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const container = document.getElementById("cart-items");
  const totalPriceEl = document.getElementById("total-price");
  const totalItemsEl = document.getElementById("total-items");

  if (!container) return;

  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = "<h2>Your cart is empty 😢</h2>";
    if (totalPriceEl) totalPriceEl.innerText = "Total: ₹0";
    if (totalItemsEl) totalItemsEl.innerText = "Items: 0";
    return;
  }

  let total = 0;
  let totalItems = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;
    totalItems += item.quantity;

    const card = document.createElement("div");
    card.className = "cart-card";

    card.innerHTML = `
      <img src="${mealImages[item.name] || 'images/default.jpg'}" alt="${item.name}">
      <div class="cart-info">
        <h3>${item.name}</h3>
        <div class="cart-price">₹${item.price}</div>

        <div class="quantity-controls">
          <button class="qty-btn" onclick="decreaseQty(${index})">−</button>
          <span class="qty-number">${item.quantity}</span>
          <button class="qty-btn" onclick="increaseQty(${index})">+</button>
        </div>
      </div>
    `;

    container.appendChild(card);
  });

  if (totalPriceEl) totalPriceEl.innerText = "Total: ₹" + total;
  if (totalItemsEl) totalItemsEl.innerText = "Items: " + totalItems;
}

// Increase Quantity
function increaseQty(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart[index].quantity += 1;
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

// Decrease Quantity
function decreaseQty(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  } else {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

// Clear Entire Cart
function clearCart() {
  localStorage.removeItem("cart");
  loadCart();
}

// 🔥 FINAL PROFESSIONAL CHECKOUT (NO ALERT, NO POPUP)
async function placeOrder() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // If cart is empty → do nothing silently
  if (cart.length === 0) {
    return;
  }

  // Calculate total amount
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Order data for MongoDB
  const orderData = {
    items: cart,
    totalAmount: totalAmount,
    customerName: "Guest User",
    address: "Demo Address"
  };

  try {
    // Send order to backend database (MongoDB)
    const response = await fetch("/api/orders/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(orderData)
    });

    if (!response.ok) {
      throw new Error("Failed to place order");
    }

    // Generate Order ID (for success page)
    const orderId = "HM" + Math.floor(100000 + Math.random() * 900000);
    localStorage.setItem("orderId", orderId);

    // Clear cart after successful order
    localStorage.removeItem("cart");

    // Redirect to success page (NO NOTIFICATION POPUP)
    window.location.href = "/success";

  } catch (error) {
    console.error("Order failed:", error);
  }
}

// Load cart on page open
document.addEventListener("DOMContentLoaded", loadCart);
