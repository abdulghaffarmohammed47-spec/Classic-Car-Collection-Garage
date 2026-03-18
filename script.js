// ---------------- SIGNUP LOGIC ----------------
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("newUsername").value.trim();
    const password = document.getElementById("newPassword").value.trim();

    if (username === "" || password === "") {
      alert("Please fill in all fields.");
      return;
    }

    // Check if user already exists
    if (localStorage.getItem("user_" + username)) {
      alert("Username already exists. Please choose another.");
      return;
    }

    // Save user in localStorage
    localStorage.setItem("user_" + username, password);
    alert("Signup successful! You can now log in.");
    window.location.href = "login.html";
  });
}

// ---------------- LOGIN LOGIC ----------------
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "" || password === "") {
      alert("Please enter both username and password.");
      return;
    }

    // Retrieve stored password for this username
    const storedPassword = localStorage.getItem("user_" + username);

    // Only allow login if both username exists AND password matches
    if (storedPassword !== null && storedPassword === password) {
      alert("Login successful! Redirecting...");
      window.location.href = "cars.html";
    } else {
      alert("Invalid credentials. Please try again or sign up.");
    }
  });
}
// ---------------- ADD TO CART ----------------
function addToCart(carName, carPrice) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const entry = `${carName} – ${carPrice}`;
  cart.push(entry);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${carName} added to your cart!`);
}

// ---------------- ADD TO BOOKINGS ----------------
function addToBookings(carName) {
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  const today = new Date();
  const date = today.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

  const entry = `${carName} – Booked on ${date}`;
  bookings.push(entry);

  localStorage.setItem("bookings", JSON.stringify(bookings));
  alert(`${carName} booked successfully!`);
}

// ---------------- ATTACH BUTTON EVENTS ----------------
document.querySelectorAll(".car-card").forEach(card => {
  const carName = card.querySelector("h2").textContent;
  const carPrice = card.querySelector("p").textContent.replace("Price: ", "");

  // Add to Cart button
  const cartBtn = card.querySelector(".add-to-cart");
  cartBtn.addEventListener("click", () => {
    addToCart(carName, carPrice);
  });

  // Book Now button
  const bookBtn = card.querySelector(".book-now");
  if (bookBtn) {
    bookBtn.addEventListener("click", (e) => {
      e.preventDefault(); // prevent link navigation
      addToBookings(carName);
    });
  }
});
// ---------------- LOAD CART ----------------
function loadDashboardCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartList = document.getElementById("dashboardCart");
  cartList.innerHTML = "";

  if (cart.length === 0) {
    cartList.innerHTML = "<li>Your cart is empty.</li>";
    return;
  }

  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    cartList.appendChild(li);
  });
}

// ---------------- LOAD BOOKINGS ----------------
function loadDashboardBookings() {
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  const bookingList = document.getElementById("dashboardBookings");
  bookingList.innerHTML = "";

  if (bookings.length === 0) {
    bookingList.innerHTML = "<li>No bookings yet.</li>";
    return;
  }

  bookings.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    bookingList.appendChild(li);
  });
}

// ---------------- CLEAR CART ----------------
document.getElementById("clearCart").addEventListener("click", () => {
  localStorage.removeItem("cart");
  loadDashboardCart();
  alert("Cart cleared!");
});

// ---------------- INITIALIZE ----------------
loadDashboardCart();
loadDashboardBookings();