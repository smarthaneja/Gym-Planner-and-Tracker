// ================================================
// SMART GYM PLANNER — shop.js
// Features: Product Data (with images), Cart System,
//           Filtering, Navigation, Cart Modal
// localStorage: cart persists across sessions
// ================================================

// ---- 1. PRODUCT DATA ----
// Each product has an image path from the local /shop folder.
// image: path to local asset (e.g. "shop/whey.png")
// emoji: fallback if the image file does not exist yet
var shopProducts = [

  // ---- PROTEIN ----
  {
    id: 1, name: "Whey Protein", brand: "MuscleBlaze", price: 2499,
    category: "Protein", image: "shop/whey.png", emoji: "💪",
    desc: "Raw Whey Concentrate — 24g protein/serving"
  },
  {
    id: 2, name: "Gold Standard Whey", brand: "Optimum Nutrition", price: 3799,
    category: "Protein", image: "shop/whey.png", emoji: "🥇",
    desc: "100% Whey — 24g protein, 5.5g BCAAs/serving"
  },
  {
    id: 3, name: "Impact Whey Protein", brand: "MyProtein", price: 2199,
    category: "Protein", image: "shop/whey.png", emoji: "⚡",
    desc: "Pure Whey — 21g protein/serving, low sugar"
  },
  {
    id: 4, name: "Real Whey Protein", brand: "BigMuscles", price: 1899,
    category: "Protein", image: "shop/whey.png", emoji: "🏋️",
    desc: "Premium Whey — 25g protein/serving, enriched with digestive enzymes"
  },
  {
    id: 5, name: "HK Whey Active", brand: "HealthKart", price: 1699,
    category: "Protein", image: "shop/whey.png", emoji: "🔥",
    desc: "Certified Whey — 23g protein/serving, India's trusted brand"
  },
  {
    id: 6, name: "Biozyme Whey Protein", brand: "MuscleBlaze", price: 3299,
    category: "Protein", image: "shop/whey.png", emoji: "🧬",
    desc: "Enhanced Absorption — 31g protein/serving with patented Biozyme technology"
  },
  {
    id: 7, name: "Iso 100 Whey Isolate", brand: "Dymatize", price: 4599,
    category: "Protein", image: "shop/whey.png", emoji: "🏆",
    desc: "100% Hydrolysed Whey Isolate — 25g protein, lactose free"
  },

  // ---- CREATINE ----
  {
    id: 8, name: "Creatine Monohydrate", brand: "MuscleBlaze", price: 699,
    category: "Creatine", image: "shop/creatine.png", emoji: "⚗️",
    desc: "Pure Creatine — 3g per serving, unflavoured"
  },
  {
    id: 9, name: "Micronized Creatine", brand: "Optimum Nutrition", price: 899,
    category: "Creatine", image: "shop/creatine.png", emoji: "🧪",
    desc: "Micronized for faster absorption — 5g/serving"
  },
  {
    id: 10, name: "Creatine Monohydrate", brand: "MyProtein", price: 599,
    category: "Creatine", image: "shop/creatine.png", emoji: "💡",
    desc: "100% Pure Creatine — unflavoured, dissolves easily"
  },
  {
    id: 11, name: "Hardcore Creatine", brand: "BigMuscles", price: 749,
    category: "Creatine", image: "shop/creatine.png", emoji: "💥",
    desc: "Advanced Creatine Matrix — 5g per serving"
  },
  {
    id: 12, name: "Creatine HCL", brand: "HealthKart", price: 849,
    category: "Creatine", image: "shop/creatine.png", emoji: "🔬",
    desc: "Creatine Hydrochloride — better solubility, no bloating"
  },

  // ---- PRE WORKOUT ----
  {
    id: 13, name: "Fury Pre Workout", brand: "MuscleBlaze", price: 1299,
    category: "Pre Workout", image: "shop/preworkout.png", emoji: "🚀",
    desc: "High-stimulant pre — 200mg caffeine, beta-alanine"
  },
  {
    id: 14, name: "Gold Standard Pre", brand: "Optimum Nutrition", price: 1799,
    category: "Pre Workout", image: "shop/preworkout.png", emoji: "⭐",
    desc: "Focus + energy blend — caffeine + creatine per scoop"
  },
  {
    id: 15, name: "THE Pre Workout", brand: "MyProtein", price: 1499,
    category: "Pre Workout", image: "shop/preworkout.png", emoji: "🎯",
    desc: "Clinically dosed — 200mg caffeine, 3g L-citrulline"
  },
  {
    id: 16, name: "Xtreme Pre Workout", brand: "HealthKart", price: 999,
    category: "Pre Workout", image: "shop/preworkout.png", emoji: "⚡",
    desc: "Energy + pump formula — with electrolytes and BCAAs"
  },
  {
    id: 17, name: "Real Pre Workout", brand: "BigMuscles", price: 1149,
    category: "Pre Workout", image: "shop/preworkout.png", emoji: "💪",
    desc: "Clean energy — 175mg caffeine, no crash, pump + focus blend"
  },

  // ---- PROTEIN BARS ----
  {
    id: 18, name: "Protein Bar (Box of 6)", brand: "MuscleBlaze", price: 599,
    category: "Bars", image: "shop/proteinbar.png", emoji: "🍫",
    desc: "Choco Fudge flavour — 20g protein, 250 kcal"
  },
  {
    id: 19, name: "Protein Bar (Box of 12)", brand: "MyProtein", price: 1199,
    category: "Bars", image: "shop/proteinbar.png", emoji: "🍬",
    desc: "Layered bar — 36g protein, real chocolate coating"
  },
  {
    id: 20, name: "HK Protein Bar (Box of 6)", brand: "HealthKart", price: 449,
    category: "Bars", image: "shop/proteinbar.png", emoji: "🥜",
    desc: "Peanut butter flavour — 15g protein, no added sugar"
  },
  {
    id: 21, name: "Raw Protein Bar (Box of 6)", brand: "BigMuscles", price: 499,
    category: "Bars", image: "shop/proteinbar.png", emoji: "💪",
    desc: "High fibre bar — 18g protein, low GI formula"
  },
  {
    id: 22, name: "Ritebite Max Protein (Box of 6)", brand: "RiteBite", price: 549,
    category: "Bars", image: "shop/proteinbar.png", emoji: "🎖️",
    desc: "Choco Almond — 20g protein, 5g fibre, zero trans fat"
  },
  {
    id: 23, name: "YogaBar Protein Bar (Box of 6)", brand: "YogaBar", price: 499,
    category: "Bars", image: "shop/proteinbar.png", emoji: "🌿",
    desc: "Dark Chocolate Almond — 10g protein, clean ingredients"
  },

  // ---- BCAA ----
  {
    id: 24, name: "BCAA Pro", brand: "MuscleBlaze", price: 1199,
    category: "BCAA", image: "shop/whey.png", emoji: "🧃",
    desc: "2:1:1 BCAA ratio — 7g BCAAs per serving, recovery formula"
  },
  {
    id: 25, name: "Essential BCAA 2:1:1", brand: "MyProtein", price: 999,
    category: "BCAA", image: "shop/whey.png", emoji: "💎",
    desc: "Watermelon flavour — 6g BCAAs, electrolytes included"
  },
  {
    id: 26, name: "BCAA Energy Drink", brand: "Optimum Nutrition", price: 1499,
    category: "BCAA", image: "shop/whey.png", emoji: "⚡",
    desc: "BCAA + caffeine blend — energy + recovery in one scoop"
  },

  // ---- VITAMINS ----
  {
    id: 27, name: "Multivitamin Sport", brand: "HealthKart", price: 649,
    category: "Vitamins", image: "shop/whey.png", emoji: "🌿",
    desc: "30 essential nutrients — daily multivitamin for active individuals"
  },
  {
    id: 28, name: "Vitamin D3 + K2", brand: "MuscleBlaze", price: 449,
    category: "Vitamins", image: "shop/whey.png", emoji: "☀️",
    desc: "2000 IU Vitamin D3 + 45mcg K2 — bone health + immunity"
  },
  {
    id: 29, name: "Omega 3 Fish Oil", brand: "Optimum Nutrition", price: 899,
    category: "Vitamins", image: "shop/whey.png", emoji: "🐟",
    desc: "1000mg EPA+DHA — heart health, joint support, anti-inflammatory"
  }
];

// ---- 2. CART DATA ----
// Cart is loaded from localStorage on page load so it persists after refresh
var cart = [];

// Load cart from localStorage
function loadCart() {
  var saved = localStorage.getItem("gymBroCart");
  if (saved) { cart = JSON.parse(saved); }
}

// Save cart to localStorage whenever it changes
function saveCart() {
  localStorage.setItem("gymBroCart", JSON.stringify(cart));
}

// ---- 3. CART ACTIONS ----

// Add a product to cart by its ID
function addToCart(productId) {
  var product = shopProducts.find(function(p) { return p.id === productId; });
  if (!product) return;

  var existing = cart.find(function(item) { return item.id === productId; });
  if (existing) {
    existing.qty += 1; // increase quantity if already in cart
  } else {
    cart.push({ id: product.id, name: product.name, brand: product.brand, price: product.price, emoji: product.emoji, qty: 1 });
  }

  saveCart();
  updateCartBadge();
  showAddedFeedback(productId);
}

// Remove an item from cart by its ID
function removeFromCart(productId) {
  cart = cart.filter(function(item) { return item.id !== productId; });
  saveCart();
  updateCartBadge();
  renderCartItems();
}

// Get total price
function getCartTotal() {
  return cart.reduce(function(total, item) { return total + (item.price * item.qty); }, 0);
}

// Get total number of items (counting quantities)
function getCartCount() {
  return cart.reduce(function(count, item) { return count + item.qty; }, 0);
}

// Clear the entire cart
function clearCart() {
  cart = [];
  saveCart();
  updateCartBadge();
  renderCartItems();
}

// ---- 4. FILTERING ----

var activeCategory = "all"; // active category filter state
var activeBrand    = "all"; // active brand filter state

// Returns products that match the active category and brand filters
function getFilteredProducts() {
  return shopProducts.filter(function(product) {
    var categoryMatch = activeCategory === "all" || product.category === activeCategory;
    var brandMatch    = activeBrand    === "all" || product.brand    === activeBrand;
    return categoryMatch && brandMatch;
  });
}

// Called when user clicks a category button
function filterByCategory(category) {
  activeCategory = category;
  // Update active button style
  document.querySelectorAll(".shop-cat-btn").forEach(function(btn) {
    btn.classList.remove("active");
    if (btn.dataset.category === category) { btn.classList.add("active"); }
  });
  renderProductGrid();
}

// Called when user clicks a brand button
function filterByBrand(brand) {
  activeBrand = brand;
  // Update active button style
  document.querySelectorAll(".shop-brand-btn").forEach(function(btn) {
    btn.classList.remove("active");
    if (btn.dataset.brand === brand) { btn.classList.add("active"); }
  });
  renderProductGrid();
}

// ---- 5. RENDER FUNCTIONS ----

// Build and insert product cards into the grid
function renderProductGrid() {
  var grid = document.getElementById("shopProductGrid");
  if (!grid) return;

  var filtered = getFilteredProducts();

  if (filtered.length === 0) {
    grid.innerHTML = '<p class="shop-no-results">No products found. Try a different filter!</p>';
    return;
  }

  // Build HTML for each product card
  grid.innerHTML = filtered.map(function(product) {
    var inCart   = cart.find(function(item) { return item.id === product.id; });
    var btnText  = inCart ? "✓ In Cart (" + inCart.qty + ")" : "Add to Cart 🛒";
    var btnClass = inCart ? "shop-add-btn in-cart" : "shop-add-btn";

    // Image with emoji fallback (onerror hides image, shows emoji div)
    var imageHTML =
      '<div class="shop-product-image-wrap">' +
        '<img class="shop-product-img" src="' + product.image + '" alt="' + product.name + '" ' +
          'onerror="this.style.display=\'none\'; this.nextElementSibling.style.display=\'flex\';" />' +
        '<div class="shop-product-emoji-fallback" style="display:none; align-items:center; justify-content:center; width:100%; font-size:3rem;">' + product.emoji + '</div>' +
      '</div>';

    return (
      '<div class="shop-product-card" id="product-card-' + product.id + '">' +
        imageHTML +
        '<div class="shop-product-info">' +
          '<p class="shop-product-name">' + product.name + '</p>' +
          '<p class="shop-product-brand">' + product.brand + '</p>' +
          '<p class="shop-product-desc">' + product.desc + '</p>' +
        '</div>' +
        '<div class="shop-product-footer">' +
          '<span class="shop-product-price">₹' + product.price.toLocaleString("en-IN") + '</span>' +
          '<button class="' + btnClass + '" onclick="addToCart(' + product.id + ')">' + btnText + '</button>' +
        '</div>' +
      '</div>'
    );
  }).join("");
}

// Render cart items inside the modal
function renderCartItems() {
  var cartList    = document.getElementById("cartItemsList");
  var cartTotal   = document.getElementById("cartTotal");
  var cartEmpty   = document.getElementById("cartEmpty");
  var cartContent = document.getElementById("cartContent");

  if (!cartList) return;

  if (cart.length === 0) {
    if (cartEmpty)   cartEmpty.classList.remove("hidden");
    if (cartContent) cartContent.classList.add("hidden");
  } else {
    if (cartEmpty)   cartEmpty.classList.add("hidden");
    if (cartContent) cartContent.classList.remove("hidden");

    cartList.innerHTML = cart.map(function(item) {
      return (
        '<div class="cart-item">' +
          '<span class="cart-item-emoji">' + item.emoji + '</span>' +
          '<div class="cart-item-info">' +
            '<p class="cart-item-name">' + item.name + '</p>' +
            '<p class="cart-item-brand">' + item.brand + '</p>' +
          '</div>' +
          '<div class="cart-item-right">' +
            '<span class="cart-item-price">₹' + (item.price * item.qty).toLocaleString("en-IN") + '</span>' +
            '<span class="cart-item-qty">x' + item.qty + '</span>' +
            '<button class="cart-remove-btn" onclick="removeFromCart(' + item.id + ')" title="Remove">✕</button>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    if (cartTotal) { cartTotal.textContent = "₹" + getCartTotal().toLocaleString("en-IN"); }
  }
}

// Update cart count badges in header button and section inline button
function updateCartBadge() {
  var count = getCartCount();

  // Header "Shop 🛒" button badge
  var headerBadge = document.getElementById("headerCartBadge");
  if (headerBadge) {
    headerBadge.textContent = count;
    if (count === 0) { headerBadge.classList.add("hidden"); }
    else             { headerBadge.classList.remove("hidden"); }
  }

  // Inline "Cart" badge inside shop section
  var inlineBadge = document.getElementById("cartBadgeInline");
  if (inlineBadge) {
    inlineBadge.textContent = count;
    if (count === 0) { inlineBadge.classList.add("hidden"); }
    else             { inlineBadge.classList.remove("hidden"); }
  }

  // Refresh grid so "In Cart" button states update
  renderProductGrid();
}

// Show toast notification when product is added
function showAddedFeedback(productId) {
  var toast = document.getElementById("toast");
  if (toast) {
    toast.textContent = "🛒 Added to cart!";
    toast.classList.remove("hidden");
    setTimeout(function() { toast.classList.add("hidden"); }, 1800);
  }
}

// ---- 6. NAVIGATION ----

// Show the shop section in the same page (no new tab)
// Called from header "Shop 🛒" button and nav link
function navigateToShop() {
  var shopSection = document.getElementById("section-shop");
  if (shopSection) {
    shopSection.classList.remove("hidden");
    shopSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  renderProductGrid();
  updateCartBadge();
}

// ---- 7. CART MODAL ----

// Open the in-page cart modal
function openShopCart() {
  var modal = document.getElementById("cartModal");
  if (modal) {
    renderCartItems();
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden"; // prevent background scrolling
  }
}

// Close the cart modal
function closeCart() {
  var modal = document.getElementById("cartModal");
  if (modal) {
    modal.classList.add("hidden");
    document.body.style.overflow = ""; // restore scrolling
  }
}

// Close modal if user clicks on the dark backdrop (not the box itself)
function handleCartBackdropClick(event) {
  if (event.target.id === "cartModal") { closeCart(); }
}

// ---- 8. CHECKOUT ----
// Frontend-only demo checkout — no real payment
function handleCheckout() {
  var count = getCartCount();
  var total = getCartTotal();
  if (count === 0) return;

  var confirmed = confirm(
    "✅ Order Summary\n\n" +
    count + " item(s) in cart\n" +
    "Total: ₹" + total.toLocaleString("en-IN") + "\n\n" +
    "Proceed to checkout? (Demo only — no real purchase)"
  );

  if (confirmed) {
    clearCart();
    closeCart();
    var toast = document.getElementById("toast");
    if (toast) {
      toast.textContent = "🎉 Order placed successfully!";
      toast.classList.remove("hidden");
      setTimeout(function() { toast.classList.add("hidden"); }, 2500);
    }
  }
}

// ---- 9. INIT ----
// Runs once when DOM is ready
function initShop() {
  loadCart();          // Restore cart from localStorage
  updateCartBadge();   // Show saved cart count on badges
  renderProductGrid(); // Render all products into the grid
}

document.addEventListener("DOMContentLoaded", initShop);
