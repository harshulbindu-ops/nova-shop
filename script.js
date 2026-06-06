const products = [
  {
    id: 1, name: "Arc Fleece Pullover", category: "apparel", price: 78, compareAt: 96,
    rating: 4.9, reviewCount: 184, purchaseCount: 942, popularity: 96, stock: 14,
    badge: "Editor favorite", isNew: false,
    description: "A structured midweight pullover with a brushed interior and clean, easy drape.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1000&q=85",
    features: ["380gsm brushed fleece", "Reinforced rib trims", "Relaxed unisex fit"],
    specs: { Material: "82% cotton, 18% recycled polyester", Fit: "Relaxed", Care: "Machine wash cold" }
  },
  {
    id: 2, name: "Aero Knit Runner", category: "footwear", price: 118, compareAt: 145,
    rating: 4.8, reviewCount: 263, purchaseCount: 1280, popularity: 99, stock: 8,
    badge: "Best seller", isNew: false,
    description: "Responsive everyday trainers balancing soft landings with stable, all-day support.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=85",
    features: ["Dual-density foam", "Engineered knit upper", "High-grip rubber pods"],
    specs: { Weight: "278g", Drop: "8mm", Use: "Road and everyday" }
  },
  {
    id: 3, name: "Field Day Crossbody", category: "accessories", price: 48, compareAt: null,
    rating: 4.7, reviewCount: 91, purchaseCount: 522, popularity: 88, stock: 22,
    badge: "Low impact", isNew: true,
    description: "A compact, weather-ready carry with thoughtful organization for daily essentials.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=85",
    features: ["Recycled ripstop shell", "Adjustable webbing strap", "Hidden security pocket"],
    specs: { Capacity: "4.5L", Material: "Recycled nylon", Water: "DWR finish" }
  },
  {
    id: 4, name: "Form Heavyweight Tee", category: "apparel", price: 42, compareAt: null,
    rating: 4.8, reviewCount: 146, purchaseCount: 731, popularity: 92, stock: 31,
    badge: "Core collection", isNew: false,
    description: "A substantial everyday tee with a refined neckline and a softly structured silhouette.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=85",
    features: ["240gsm combed cotton", "Pre-shrunk finish", "Bound rib collar"],
    specs: { Material: "100% cotton", Fit: "Modern relaxed", Origin: "Responsibly made" }
  },
  {
    id: 5, name: "Transit Utility Pack", category: "accessories", price: 94, compareAt: 112,
    rating: 4.9, reviewCount: 118, purchaseCount: 615, popularity: 94, stock: 5,
    badge: "Only 5 left", isNew: false,
    description: "A streamlined commuter pack with protected tech storage and quick-access pockets.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=85",
    features: ["Padded 16-inch laptop sleeve", "Luggage pass-through", "Breathable back panel"],
    specs: { Capacity: "22L", Material: "Ballistic recycled nylon", Warranty: "2 years" }
  },
  {
    id: 6, name: "Ridge Trail Low", category: "footwear", price: 136, compareAt: null,
    rating: 4.6, reviewCount: 74, purchaseCount: 389, popularity: 84, stock: 11,
    badge: "New season", isNew: true,
    description: "A city-to-trail shoe with protective cushioning and dependable wet-surface traction.",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=85",
    features: ["Rock protection plate", "Water-resistant upper", "4mm trail lugs"],
    specs: { Weight: "326g", Drop: "6mm", Terrain: "Light trail and city" }
  },
  {
    id: 7, name: "Studio Flex Pant", category: "apparel", price: 72, compareAt: 88,
    rating: 4.7, reviewCount: 102, purchaseCount: 481, popularity: 87, stock: 17,
    badge: "20% off", isNew: true,
    description: "Tapered stretch trousers designed to move cleanly from commute to training.",
    image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=1000&q=85",
    features: ["Four-way stretch", "Secure zip pocket", "Moisture-wicking finish"],
    specs: { Material: "Recycled nylon blend", Fit: "Tapered", Inseam: "30 in" }
  },
  {
    id: 8, name: "Halo Polarized Frame", category: "accessories", price: 64, compareAt: null,
    rating: 4.6, reviewCount: 67, purchaseCount: 344, popularity: 81, stock: 26,
    badge: "UV400", isNew: true,
    description: "Lightweight polarized sunglasses with a balanced profile and glare-cutting clarity.",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85",
    features: ["Polarized lenses", "Bio-acetate frame", "Protective hard case"],
    specs: { Protection: "100% UVA/UVB", Width: "142mm", Weight: "24g" }
  }
];

const KEYS = {
  cart: "nova-cart-v2", wishlist: "nova-wishlist-v2", recent: "nova-recent-v2",
  reviews: "nova-reviews-v2", orders: "nova-orders-v2", users: "nova-users-v2", session: "nova-session-v2"
};
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
}[char]));
const money = value => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
const cart = new Map(read(KEYS.cart, []));
const wishlist = new Set(read(KEYS.wishlist, []));
let recent = read(KEYS.recent, []);
let reviews = read(KEYS.reviews, []);
let orders = read(KEYS.orders, []);
let users = read(KEYS.users, []);
let session = read(KEYS.session, null);
let authMode = "signin";
let activeCheckoutStep = 1;

if (!users.some(user => user.email === "admin@nova.com")) {
  users.push({ id: "admin", name: "Nova Admin", email: "admin@nova.com", password: "Admin123!", role: "admin" });
  write(KEYS.users, users);
}
if (!reviews.length) {
  reviews = [
    { id: 1, productId: 2, name: "Jordan M.", rating: 5, title: "Comfort without the bulk", message: "The cushioning feels soft but stable. I wore them through a full travel day with no hot spots.", date: "2026-05-18", verified: true, helpful: 34 },
    { id: 2, productId: 1, name: "Priya S.", rating: 5, title: "The weight is exactly right", message: "Substantial enough to hold its shape, but the brushed inside still feels genuinely comfortable.", date: "2026-04-29", verified: true, helpful: 21 },
    { id: 3, productId: 4, name: "Marcus L.", rating: 4, title: "A polished everyday tee", message: "The collar and fabric are excellent. I sized up for a looser fit and it worked perfectly.", date: "2026-05-07", verified: true, helpful: 16 }
  ];
  write(KEYS.reviews, reviews);
}

function productScore(product) {
  return product.purchaseCount * 0.45 + product.reviewCount * 0.2 + product.rating * 50 + product.popularity * 2;
}
function productById(id) { return products.find(product => product.id === Number(id)); }
function saveCart() { write(KEYS.cart, [...cart.entries()]); updateCartUI(); }
function currentUser() { return session ? users.find(user => user.id === session.userId) : null; }
function toast(message, type = "success") {
  const container = $("#toast-container") || document.body.appendChild(Object.assign(document.createElement("div"), { id: "toast-container", className: "toast-container" }));
  const item = document.createElement("div");
  item.className = `toast-message toast-${type}`;
  item.setAttribute("role", "status");
  item.textContent = message;
  container.append(item);
  setTimeout(() => item.remove(), 3200);
}
function updateCartUI() {
  const count = [...cart.values()].reduce((sum, quantity) => sum + quantity, 0);
  $$("#cart-count").forEach(node => { node.textContent = count; });
  renderCart();
}
function addToCart(id, quantity = 1) {
  const product = productById(id);
  if (!product || product.stock < 1) return toast("This item is currently unavailable.", "error");
  const next = Math.min((cart.get(product.id) || 0) + quantity, product.stock);
  cart.set(product.id, next);
  saveCart();
  toast(`${product.name} added to your bag.`);
}
function changeQuantity(id, delta) {
  const product = productById(id);
  const next = (cart.get(Number(id)) || 0) + delta;
  if (next <= 0) cart.delete(Number(id));
  else cart.set(Number(id), Math.min(next, product.stock));
  saveCart();
}
function cartSubtotal() {
  return [...cart].reduce((sum, [id, quantity]) => sum + (productById(id)?.price || 0) * quantity, 0);
}
function renderCart() {
  const container = $("#drawer-items");
  if (!container) return;
  if (!cart.size) container.innerHTML = `<div class="empty-state"><strong>Your bag is ready for a first pick.</strong><p>Explore the latest collection and add something you love.</p></div>`;
  else container.innerHTML = [...cart].map(([id, quantity]) => {
    const product = productById(id);
    return `<article class="cart-item">
      <img src="${product.image}" alt="">
      <div><strong>${escapeHtml(product.name)}</strong><span>${money(product.price)}</span>
        <div class="quantity-control" aria-label="Quantity for ${escapeHtml(product.name)}">
          <button type="button" data-qty="${id}" data-delta="-1" aria-label="Decrease quantity">−</button>
          <span>${quantity}</span>
          <button type="button" data-qty="${id}" data-delta="1" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button class="icon-button" type="button" data-remove="${id}" aria-label="Remove ${escapeHtml(product.name)}">×</button>
    </article>`;
  }).join("");
  const total = $("#drawer-total");
  if (total) total.textContent = money(cartSubtotal());
}
function toggleCart(open) {
  const drawer = $("#cart-drawer");
  if (!drawer) return;
  drawer.classList.toggle("hidden", !open);
  drawer.setAttribute("aria-hidden", String(!open));
  document.body.classList.toggle("no-scroll", open);
  if (open) $("#drawer-close")?.focus();
}
function toggleWishlist(id) {
  const product = productById(id);
  if (wishlist.has(id)) {
    wishlist.delete(id);
    toast("Removed from saved items.");
  } else {
    wishlist.add(id);
    toast(`${product.name} saved.`);
  }
  write(KEYS.wishlist, [...wishlist]);
  renderAllProductSections();
  renderProfile();
}
function card(product, rank = null) {
  const discount = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0;
  return `<article class="product-card" data-product="${product.id}">
    <div class="product-media">
      <a href="product.html?productId=${product.id}" aria-label="View ${escapeHtml(product.name)}">
        <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy">
      </a>
      <div class="card-badges">${rank ? `<span class="badge badge-accent">#${rank} Best seller</span>` : ""}<span class="badge">${escapeHtml(product.badge)}</span></div>
      <button class="wishlist-button ${wishlist.has(product.id) ? "active" : ""}" data-wishlist="${product.id}" type="button" aria-label="${wishlist.has(product.id) ? "Remove from" : "Add to"} wishlist">${wishlist.has(product.id) ? "♥" : "♡"}</button>
    </div>
    <div class="product-copy">
      <p class="product-category">${product.category}</p>
      <h3><a href="product.html?productId=${product.id}">${escapeHtml(product.name)}</a></h3>
      <p class="product-description">${escapeHtml(product.description)}</p>
      <div class="rating-row"><span aria-label="${product.rating} out of 5 stars">★ ${product.rating}</span><span>${product.reviewCount} reviews</span></div>
      <div class="price-row"><strong>${money(product.price)}</strong>${product.compareAt ? `<del>${money(product.compareAt)}</del><span class="discount">${discount}% off</span>` : ""}</div>
      <p class="stock-line ${product.stock <= 8 ? "stock-low" : ""}">${product.stock <= 8 ? `Only ${product.stock} left` : "In stock, ready to ship"}</p>
      <div class="product-actions"><button class="btn btn-secondary" data-quick="${product.id}" type="button">Quick view</button><button class="btn btn-primary" data-add="${product.id}" type="button">Add to bag</button></div>
    </div>
  </article>`;
}
function renderInto(selector, list, ranked = false) {
  const container = $(selector);
  if (!container) return;
  container.innerHTML = list.length ? list.map((product, index) => card(product, ranked ? index + 1 : null)).join("") : `<div class="empty-state"><strong>No exact matches.</strong><p>Try removing a filter or searching a broader term.</p></div>`;
}
function renderAllProductSections() {
  const best = [...products].sort((a, b) => productScore(b) - productScore(a)).slice(0, 4);
  renderInto("#best-seller-grid", best, true);
  renderInto("#trending-grid", [...products].sort((a, b) => b.popularity - a.popularity).slice(0, 4));
  renderInto("#new-arrivals-grid", products.filter(product => product.isNew).slice(0, 4));
  renderCatalog();
  const recentProducts = recent.map(productById).filter(Boolean);
  renderInto("#recently-viewed-grid", recentProducts);
  $("#recently-viewed-section")?.classList.toggle("hidden", !recentProducts.length);
}
function filteredProducts() {
  const query = ($("#search-input")?.value || "").trim().toLowerCase();
  const category = $("#category-filter")?.value || "all";
  const rating = Number($("#rating-filter")?.value || 0);
  const price = Number($("#price-filter")?.value || Infinity);
  let list = products.filter(product => {
    const haystack = `${product.name} ${product.category} ${product.description} ${product.features.join(" ")}`.toLowerCase();
    return (!query || haystack.includes(query)) && (category === "all" || product.category === category) && product.rating >= rating && product.price <= price;
  });
  const sort = $("#sort-filter")?.value || "featured";
  if (sort === "price-low") list.sort((a, b) => a.price - b.price);
  if (sort === "price-high") list.sort((a, b) => b.price - a.price);
  if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
  if (sort === "newest") list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
  if (sort === "featured") list.sort((a, b) => productScore(b) - productScore(a));
  return list;
}
function renderCatalog() {
  const grid = $("#product-grid");
  if (!grid) return;
  const list = filteredProducts();
  renderInto("#product-grid", list);
  const count = $("#result-count");
  if (count) count.textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;
  renderSuggestions();
}
function renderSuggestions() {
  const box = $("#search-suggestions");
  const input = $("#search-input");
  if (!box || !input) return;
  const query = input.value.trim().toLowerCase();
  if (!query) return box.classList.add("hidden");
  const matches = products.filter(product => product.name.toLowerCase().includes(query)).slice(0, 4);
  box.innerHTML = matches.map(product => `<button type="button" data-suggestion="${escapeHtml(product.name)}"><img src="${product.image}" alt=""><span><strong>${escapeHtml(product.name)}</strong><small>${money(product.price)}</small></span></button>`).join("");
  box.classList.toggle("hidden", !matches.length);
}
function openQuickView(id) {
  const product = productById(id);
  const modal = $("#quick-view-modal");
  if (!modal) return;
  modal.innerHTML = `<section class="modal-panel quick-view" role="document">
    <button class="icon-button modal-close" data-close-modal type="button" aria-label="Close quick view">×</button>
    <img src="${product.image}" alt="${escapeHtml(product.name)}">
    <div><p class="eyebrow">${product.category}</p><h2>${escapeHtml(product.name)}</h2>
      <div class="rating-row"><span>★ ${product.rating}</span><span>${product.reviewCount} reviews</span></div>
      <p>${escapeHtml(product.description)}</p>
      <ul class="feature-list">${product.features.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      <div class="price-row"><strong>${money(product.price)}</strong>${product.compareAt ? `<del>${money(product.compareAt)}</del>` : ""}</div>
      <div class="product-actions"><button class="btn btn-primary" data-add="${product.id}" type="button">Add to bag</button><a class="btn btn-secondary" href="product.html?productId=${product.id}">View details</a></div>
    </div></section>`;
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  $("[data-close-modal]", modal)?.focus();
}
function closeModal(modal) {
  modal?.classList.add("hidden");
  modal?.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

function ensureAuthModal() {
  let modal = $("#auth-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "auth-modal";
    modal.className = "overlay hidden";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-hidden", "true");
    document.body.append(modal);
  }
  return modal;
}
function renderAuthModal(mode = authMode) {
  authMode = mode;
  const signup = mode === "signup";
  const modal = ensureAuthModal();
  modal.innerHTML = `<section class="modal-panel auth-panel" role="document">
    <button class="icon-button modal-close" data-close-modal type="button" aria-label="Close account dialog">×</button>
    <div class="auth-intro"><p class="eyebrow">Nova membership</p><h2>${signup ? "Create your account" : "Welcome back"}</h2>
      <p>${signup ? "Save favorites, track orders, and move through checkout faster." : "Sign in to access your saved items and order history."}</p></div>
    <form id="auth-form" class="auth-form" novalidate>
      ${signup ? `<div class="form-group"><label for="auth-name">Full name</label><input id="auth-name" name="name" autocomplete="name" required minlength="2"><small class="field-error"></small></div>` : ""}
      <div class="form-group"><label for="auth-email">Email address</label><input id="auth-email" name="email" type="email" autocomplete="email" required placeholder="you@example.com"><small class="field-error"></small></div>
      <div class="form-group"><label for="auth-password">Password</label><input id="auth-password" name="password" type="password" autocomplete="${signup ? "new-password" : "current-password"}" required minlength="8"><small class="field-hint">${signup ? "Use 8+ characters with upper, lower, and a number." : ""}</small><small class="field-error"></small></div>
      ${signup ? `<div class="form-group"><label for="auth-confirm">Confirm password</label><input id="auth-confirm" name="confirm" type="password" autocomplete="new-password" required><small class="field-error"></small></div>` : ""}
      <div id="auth-status" class="form-status" aria-live="polite"></div>
      <button class="btn btn-primary btn-full" type="submit">${signup ? "Create account" : "Sign in"}</button>
      <button class="text-button" data-auth-switch type="button">${signup ? "Already a member? Sign in" : "New to Nova? Create an account"}</button>
      ${!signup ? `<p class="demo-note">Admin demo: admin@nova.com / Admin123!</p>` : ""}
    </form></section>`;
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  $("#auth-email", modal)?.focus();
}
function validPassword(value) { return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(value); }
function submitAuth(form) {
  const data = new FormData(form);
  const email = String(data.get("email") || "").trim().toLowerCase();
  const password = String(data.get("password") || "");
  const status = $("#auth-status", form);
  status.textContent = "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setAuthError(status, "Enter a valid email address.");
  if (authMode === "signup") {
    const name = String(data.get("name") || "").trim();
    if (name.length < 2) return setAuthError(status, "Enter your full name.");
    if (!validPassword(password)) return setAuthError(status, "Password must contain upper and lowercase letters, a number, and at least 8 characters.");
    if (password !== data.get("confirm")) return setAuthError(status, "Passwords do not match.");
    if (users.some(user => user.email === email)) return setAuthError(status, "An account already exists for this email.");
    const user = { id: crypto.randomUUID?.() || String(Date.now()), name, email, password, role: "customer" };
    users.push(user);
    write(KEYS.users, users);
    session = { userId: user.id, createdAt: new Date().toISOString() };
    write(KEYS.session, session);
    toast("Account created. Welcome to Nova.");
  } else {
    const user = users.find(item => item.email === email && item.password === password);
    if (!user) return setAuthError(status, "Email or password is incorrect.");
    session = { userId: user.id, createdAt: new Date().toISOString() };
    write(KEYS.session, session);
    toast(`Welcome back, ${user.name.split(" ")[0]}.`);
  }
  closeModal($("#auth-modal"));
  updateAuthState();
  renderProfile();
  protectPage();
}
function setAuthError(node, message) { node.textContent = message; node.className = "form-status error"; }
function updateAuthState() {
  const user = currentUser();
  $$("#auth-toggle").forEach(button => {
    button.textContent = user ? `Hi, ${user.name.split(" ")[0]}` : "Sign in";
    button.setAttribute("aria-label", user ? "Open profile" : "Sign in or create an account");
  });
}
function logout() {
  session = null;
  localStorage.removeItem(KEYS.session);
  updateAuthState();
  toast("You have been signed out.");
  if (document.body.classList.contains("page-profile") || document.body.classList.contains("page-admin") || document.body.classList.contains("page-analytics")) {
    setTimeout(() => { location.href = "index.html"; }, 500);
  }
}
function protectPage() {
  const user = currentUser();
  const adminOnly = document.body.matches(".page-admin, .page-analytics");
  const accountOnly = document.body.matches(".page-profile");
  if (adminOnly && user?.role !== "admin") {
    document.querySelector("main").innerHTML = `<section class="access-state"><p class="eyebrow">Restricted area</p><h1>Admin access required</h1><p>Sign in with an administrator account to view store operations.</p><button class="btn btn-primary" data-open-auth type="button">Admin sign in</button></section>`;
  } else if (accountOnly && !user) {
    document.querySelector("main").innerHTML = `<section class="access-state"><p class="eyebrow">Your Nova account</p><h1>Sign in to view your profile</h1><p>Your orders, saved items, and recently viewed products will appear here.</p><button class="btn btn-primary" data-open-auth type="button">Sign in</button></section>`;
  }
}

function renderProductPage() {
  const id = Number(new URLSearchParams(location.search).get("productId")) || 1;
  const product = productById(id);
  if (!product || !$("#detail-name")) return;
  recent = [id, ...recent.filter(item => item !== id)].slice(0, 6);
  write(KEYS.recent, recent);
  document.title = `${product.name} | Nova Shop`;
  $("#detail-main-image").src = product.image;
  $("#detail-main-image").alt = product.name;
  $("#detail-name").textContent = product.name;
  $("#detail-category").textContent = product.category;
  $("#detail-badge").textContent = product.badge;
  $("#detail-tagline").textContent = product.description;
  $("#detail-rating").textContent = `★ ${product.rating}`;
  $("#detail-review-count").textContent = `${product.reviewCount} customer ratings`;
  $("#detail-description").textContent = product.description;
  $("#detail-price").textContent = money(product.price);
  $("#detail-delivery").textContent = "Free delivery over $75";
  $("#detail-stock-message").textContent = product.stock <= 8 ? `Low stock: ${product.stock} remaining` : "In stock and ready to dispatch";
  $("#detail-shipping-info").textContent = "Free returns within 30 days. Orders placed before 2 PM ship the same business day.";
  $("#detail-features").innerHTML = product.features.map(feature => `<span class="feature-pill">${escapeHtml(feature)}</span>`).join("");
  const stockBadge = $("#stock-badge");
  if (stockBadge) stockBadge.textContent = product.stock <= 8 ? "Selling fast" : "Available";
  const specs = $("#product-specs");
  if (specs) specs.innerHTML = Object.entries(product.specs).map(([key, value]) => `<div><dt>${escapeHtml(key)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("");
  $("#detail-add-cart")?.addEventListener("click", () => addToCart(id));
  $("#detail-buy-now")?.addEventListener("click", () => { addToCart(id); location.href = "checkout.html"; });
  $("#detail-wishlist")?.addEventListener("click", () => toggleWishlist(id));
  renderProductReviews(id);
  renderInto("#also-bought-grid", products.filter(item => item.id !== id && item.category === product.category).concat(products.filter(item => item.id !== id && item.category !== product.category)).slice(0, 3));
}
function renderProductReviews(productId) {
  const container = $("#product-review-grid");
  if (!container) return;
  const filter = $("#review-filter")?.value || "all";
  const list = reviews.filter(review => review.productId === productId && (filter === "all" || review.rating === Number(filter))).sort((a, b) => new Date(b.date) - new Date(a.date));
  const all = reviews.filter(review => review.productId === productId);
  const breakdown = $("#rating-breakdown");
  if (breakdown) breakdown.innerHTML = [5,4,3,2,1].map(rating => {
    const count = all.filter(review => review.rating === rating).length;
    const width = all.length ? count / all.length * 100 : 0;
    return `<div><span>${rating} star</span><span class="rating-track"><i style="width:${width}%"></i></span><span>${count}</span></div>`;
  }).join("");
  container.innerHTML = list.length ? list.map(review => `<article class="review-card">
    <div class="review-card-header"><div><strong>${escapeHtml(review.name)}</strong><p>${review.verified ? '<span class="verified">Verified purchase</span>' : ""} · <time datetime="${review.date}">${new Date(review.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</time></p></div><span class="review-stars">${"★".repeat(review.rating)}</span></div>
    <h3>${escapeHtml(review.title || "Customer review")}</h3><p>${escapeHtml(review.message)}</p>
    <button class="helpful-button" type="button" data-helpful="${review.id}">Helpful (${review.helpful || 0})</button>
  </article>`).join("") : `<div class="empty-state"><p>No reviews match this rating yet.</p></div>`;
}
function submitReview(form) {
  const user = currentUser();
  if (!user) return renderAuthModal("signin");
  const productId = Number(new URLSearchParams(location.search).get("productId")) || 1;
  const data = new FormData(form);
  reviews.push({
    id: Date.now(), productId, name: user.name, rating: Number(data.get("rating")),
    title: String(data.get("title")).trim(), message: String(data.get("message")).trim(),
    date: new Date().toISOString().slice(0, 10), verified: orders.some(order => order.userId === user.id && order.items.some(item => item.productId === productId)), helpful: 0
  });
  write(KEYS.reviews, reviews);
  form.reset();
  renderProductReviews(productId);
  toast("Thanks. Your review is now live.");
}

function renderCheckout() {
  const items = $("#checkout-items");
  if (!items) return;
  if (!cart.size) {
    items.innerHTML = `<div class="empty-state"><strong>Your bag is empty.</strong><p>Add a product before starting checkout.</p><a class="btn btn-secondary" href="index.html#products">Browse products</a></div>`;
    $("#checkout-next")?.setAttribute("disabled", "");
  } else {
    items.innerHTML = [...cart].map(([id, quantity]) => {
      const product = productById(id);
      return `<div class="summary-item"><img src="${product.image}" alt=""><div><strong>${escapeHtml(product.name)}</strong><span>Qty ${quantity}</span></div><strong>${money(product.price * quantity)}</strong></div>`;
    }).join("");
  }
  const subtotal = cartSubtotal();
  const shipping = subtotal >= 75 || !subtotal ? 0 : 8;
  const tax = subtotal * 0.0825;
  $("#checkout-subtotal").textContent = money(subtotal);
  $("#checkout-shipping").textContent = shipping ? money(shipping) : "Free";
  $("#checkout-tax").textContent = money(tax);
  $("#checkout-total").textContent = money(subtotal + shipping + tax);
  showCheckoutStep(activeCheckoutStep);
}
function showCheckoutStep(step) {
  activeCheckoutStep = step;
  $$("[data-checkout-panel]").forEach(panel => panel.classList.toggle("hidden", Number(panel.dataset.checkoutPanel) !== step));
  $$(".checkout-step").forEach(item => {
    const index = Number(item.dataset.step);
    item.classList.toggle("active", index === step);
    item.classList.toggle("complete", index < step);
    if (index === step) item.setAttribute("aria-current", "step"); else item.removeAttribute("aria-current");
  });
}
function nextCheckoutStep() {
  if (!cart.size) return;
  if (activeCheckoutStep === 1) return showCheckoutStep(2);
  if (activeCheckoutStep === 2) {
    const form = $("#shipping-form");
    if (!form.reportValidity()) return;
    return showCheckoutStep(3);
  }
}
function placeOrder() {
  const form = $("#payment-form");
  if (!form?.reportValidity() || !cart.size) return;
  const user = currentUser();
  const subtotal = cartSubtotal();
  const shipping = subtotal >= 75 ? 0 : 8;
  const tax = subtotal * 0.0825;
  const order = {
    id: `NV-${String(Date.now()).slice(-8)}`, createdAt: new Date().toISOString(), status: "Processing",
    userId: user?.id || null, email: $("#ship-email")?.value || user?.email || "",
    items: [...cart].map(([productId, quantity]) => ({ productId, quantity })),
    total: subtotal + shipping + tax
  };
  orders.push(order);
  write(KEYS.orders, orders);
  cart.clear();
  saveCart();
  showCheckoutStep(4);
  $("#confirmation-number").textContent = order.id;
  $("#confirmation-email").textContent = order.email;
  toast("Order confirmed.");
}
function renderProfile() {
  const user = currentUser();
  if (!user || !$("#profile-name")) return;
  $("#profile-name").textContent = user.name;
  $("#profile-email").textContent = user.email;
  const userOrders = orders.filter(order => order.userId === user.id || order.email === user.email);
  $("#profile-orders-count").textContent = `${userOrders.length} order${userOrders.length === 1 ? "" : "s"}`;
  $("#profile-wishlist-count").textContent = `${wishlist.size} saved`;
  $("#profile-recent-count").textContent = `${recent.length} viewed`;
  $("#profile-summary")?.classList.remove("hidden");
  $("#profile-orders-section")?.classList.remove("hidden");
  $("#profile-wishlist-section")?.classList.remove("hidden");
  $("#profile-recent-section")?.classList.remove("hidden");
  $("#order-history").innerHTML = userOrders.length ? userOrders.slice().reverse().map(order => `<article class="order-card"><div><strong>${order.id}</strong><span>${new Date(order.createdAt).toLocaleDateString()}</span></div><div><span>${order.status}</span><strong>${money(order.total)}</strong></div></article>`).join("") : `<div class="empty-state"><p>No orders yet.</p></div>`;
  renderInto("#wishlist-grid", [...wishlist].map(productById).filter(Boolean));
  renderInto("#profile-recent-grid", recent.map(productById).filter(Boolean));
}
function renderAdmin() {
  if (currentUser()?.role !== "admin" || !$("#admin-product-table")) return;
  $("#admin-orders-pending").textContent = orders.filter(order => order.status === "Processing").length;
  $("#admin-stock-count").textContent = products.reduce((sum, product) => sum + product.stock, 0);
  $("#admin-support-count").textContent = reviews.filter(review => review.rating <= 2).length;
  $("#admin-product-table").innerHTML = products.map(product => `<div class="table-row"><strong>${escapeHtml(product.name)}</strong><span>${product.category}</span><span>${money(product.price)}</span><span class="${product.stock <= 8 ? "stock-low" : ""}">${product.stock} units</span></div>`).join("");
  $("#admin-review-list").innerHTML = reviews.slice().reverse().slice(0, 4).map(review => `<article class="review-card"><div class="review-card-header"><strong>${escapeHtml(review.name)}</strong><span class="review-stars">${review.rating} ★</span></div><p>${escapeHtml(review.message)}</p></article>`).join("");
}
function renderAnalytics() {
  if (currentUser()?.role !== "admin" || !$("#analytics-revenue")) return;
  const revenue = orders.reduce((sum, order) => sum + order.total, 0);
  $("#analytics-revenue").textContent = money(revenue);
  $("#analytics-conversion").textContent = orders.length ? `${Math.min(8.9, orders.length * 0.7).toFixed(1)}%` : "0.0%";
  $("#analytics-average").textContent = money(orders.length ? revenue / orders.length : 0);
  $("#analytics-category-list").innerHTML = ["apparel", "footwear", "accessories"].map(category => {
    const units = orders.reduce((sum, order) => sum + order.items.filter(item => productById(item.productId)?.category === category).reduce((n, item) => n + item.quantity, 0), 0);
    return `<div class="analytics-item"><strong>${category}</strong><span>${units} units sold</span></div>`;
  }).join("");
  $("#analytics-sources").innerHTML = [["Organic search","41%"],["Email","24%"],["Social","19%"],["Direct","16%"]].map(([label,value]) => `<div class="analytics-item"><strong>${label}</strong><span>${value}</span></div>`).join("");
}

document.addEventListener("click", event => {
  const target = event.target.closest("button, a");
  if (!target) return;
  if (target.matches("[data-add]")) addToCart(Number(target.dataset.add));
  if (target.matches("[data-wishlist]")) toggleWishlist(Number(target.dataset.wishlist));
  if (target.matches("[data-quick]")) openQuickView(Number(target.dataset.quick));
  if (target.matches("[data-qty]")) changeQuantity(Number(target.dataset.qty), Number(target.dataset.delta));
  if (target.matches("[data-remove]")) { cart.delete(Number(target.dataset.remove)); saveCart(); }
  if (target.matches("#cart-toggle, #cart-button")) toggleCart(true);
  if (target.matches("#drawer-close")) toggleCart(false);
  if (target.matches("#drawer-checkout")) location.href = "checkout.html";
  if (target.matches("#auth-toggle")) currentUser() ? location.href = "profile.html" : renderAuthModal("signin");
  if (target.matches("[data-open-auth]")) renderAuthModal("signin");
  if (target.matches("[data-close-modal]")) closeModal(target.closest(".overlay"));
  if (target.matches("[data-auth-switch]")) renderAuthModal(authMode === "signin" ? "signup" : "signin");
  if (target.matches("#profile-logout")) logout();
  if (target.matches("[data-suggestion]")) { $("#search-input").value = target.dataset.suggestion; $("#search-suggestions").classList.add("hidden"); renderCatalog(); }
  if (target.matches(".category-card")) {
    const filter = $("#category-filter");
    if (filter) { filter.value = target.dataset.category; renderCatalog(); location.hash = "products"; }
  }
  if (target.matches("#checkout-next, [data-checkout-next]")) nextCheckoutStep();
  if (target.matches("[data-checkout-back]")) showCheckoutStep(Number(target.dataset.checkoutBack));
  if (target.matches("#place-order")) placeOrder();
  if (target.matches("[data-helpful]")) {
    const review = reviews.find(item => item.id === Number(target.dataset.helpful));
    if (review) { review.helpful = (review.helpful || 0) + 1; write(KEYS.reviews, reviews); renderProductReviews(review.productId); }
  }
  if (target.matches(".nav-toggle")) {
    const nav = $(".nav-list");
    const open = nav.classList.toggle("open");
    target.setAttribute("aria-expanded", String(open));
  }
});
document.addEventListener("submit", event => {
  if (event.target.matches("#auth-form")) { event.preventDefault(); submitAuth(event.target); }
  if (event.target.matches("#review-form")) { event.preventDefault(); submitReview(event.target); }
  if (event.target.matches("#newsletter-form")) { event.preventDefault(); event.target.reset(); toast("You are on the list. Watch your inbox."); }
});
document.addEventListener("input", event => {
  if (event.target.matches("#search-input, #category-filter, #rating-filter, #price-filter, #sort-filter")) renderCatalog();
});
document.addEventListener("change", event => {
  if (event.target.matches("#category-filter, #rating-filter, #price-filter, #sort-filter")) renderCatalog();
  if (event.target.matches("#review-filter")) renderProductReviews(Number(new URLSearchParams(location.search).get("productId")) || 1);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") { toggleCart(false); $$(".overlay:not(.hidden)").forEach(closeModal); }
});
$$(".overlay").forEach(overlay => overlay.addEventListener("click", event => { if (event.target === overlay) closeModal(overlay); }));

function init() {
  protectPage();
  updateAuthState();
  updateCartUI();
  renderAllProductSections();
  renderProductPage();
  renderCheckout();
  renderProfile();
  renderAdmin();
  renderAnalytics();
}
init();
