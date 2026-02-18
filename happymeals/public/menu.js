// Meal images mapping
const mealImages = {
  "Burger": "images/burger.jpg",
  "Pizza": "images/pizza.jpg",
  "Pasta": "images/pasta.jpg",
  "Sandwich": "images/sandwich.jpg"
};

// Load meals from backend API
async function loadMeals() {
  try {
    const res = await fetch("/api/meals");
    const meals = await res.json();

    const container = document.getElementById("meals-container");
    if (!container) return;

    container.innerHTML = "";

    meals.forEach(meal => {
      const div = document.createElement("div");
      div.className = "meal-card";

      div.innerHTML = `
        <img src="${mealImages[meal.name] || 'images/default.jpg'}" alt="${meal.name}">
        
        <div class="meal-info">
          <h3>${meal.name}</h3>
          <div class="rating">⭐ 4.5</div>
          <div class="price">₹${meal.price}</div>
          
          <button 
            class="add-cart-btn"
            onclick="addToCart(${meal.id}, '${meal.name}', ${meal.price}, this)">
            Add to Cart 🛒
          </button>
        </div>
      `;

      container.appendChild(div);
    });

    // Update cart count on page load
    updateCartCount();

  } catch (error) {
    console.error("Error loading meals:", error);
  }
}

// Add item to cart (NO POPUP)
function addToCart(id, name, price, buttonElement) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Check if item already exists
  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: id,
      name: name,
      price: price,
      quantity: 1
    });
  }

  // Save updated cart
  localStorage.setItem("cart", JSON.stringify(cart));

  // Update cart count in navbar
  updateCartCount();

  // Smooth button feedback (instead of alert popup)
  if (buttonElement) {
    const originalText = buttonElement.innerText;
    buttonElement.innerText = "Added ✓";
    buttonElement.disabled = true;

    setTimeout(() => {
      buttonElement.innerText = originalText;
      buttonElement.disabled = false;
    }, 1200);
  }
}

// Update cart count in navbar
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartCountElement = document.getElementById("cart-count");

  if (cartCountElement) {
    let totalItems = 0;
    cart.forEach(item => {
      totalItems += item.quantity;
    });
    cartCountElement.innerText = totalItems;
  }
}

// Load meals when page opens
document.addEventListener("DOMContentLoaded", loadMeals);

if (localStorage.getItem("freeMealWinner") === "true") {
  const badge = document.createElement("span");
  badge.innerText = " 🏆 Free Meal Winner!";
  badge.style.color = "gold";
  document.querySelector(".logo").appendChild(badge);
}
