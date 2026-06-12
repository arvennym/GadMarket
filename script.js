let cart = [];
let total = 0;
let quantity = 1;

function addToCart(name, price) {
  cart.push({
    name: name,
    price: price,
    quantity: 1
  });

  total += price;
  updateCart();
  document.getElementById("cartPanel").classList.add("active");
}

function addToCartWithQuantity(name, price) {
  const itemQuantity = quantity;

  cart.push({
    name: name,
    price: price,
    quantity: itemQuantity
  });

  total += price * itemQuantity;
  updateCart();
  document.getElementById("cartPanel").classList.add("active");
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const totalPrice = document.getElementById("totalPrice");
  const cartCount = document.getElementById("cart-count");

  cartItems.innerHTML = "";

  cart.forEach(function(item, index) {
    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <strong>${item.name}</strong>
      <p>Adet: ${item.quantity}</p>
      <p>₺${formatPrice(item.price * item.quantity)}</p>
      <button onclick="removeFromCart(${index})">Sil</button>
    `;

    cartItems.appendChild(div);
  });

  totalPrice.textContent = formatPrice(total);

  let count = 0;
  cart.forEach(function(item) {
    count += item.quantity;
  });

  cartCount.textContent = count;
}

function removeFromCart(index) {
  total -= cart[index].price * cart[index].quantity;
  cart.splice(index, 1);
  updateCart();
}

function toggleCart() {
  document.getElementById("cartPanel").classList.toggle("active");
}

function checkout() {
  if (cart.length === 0) {
    alert("Sepetiniz boş!");
    return;
  }

  let message = "Merhaba, GadMarket sitesinden sipariş vermek istiyorum:%0A%0A";

  cart.forEach(function(item) {
    message += "- " + item.name + " | Adet: " + item.quantity + " | ₺" + formatPrice(item.price * item.quantity) + "%0A";
  });

  message += "%0AToplam: ₺" + formatPrice(total);

  window.open("https://wa.me/905514753938?text=" + message, "_blank");
}

function buyNow(name, price) {
  const message = `Merhaba, ${name} ürününü satın almak istiyorum. Fiyat: ₺${formatPrice(price)}`;
  window.open("https://wa.me/905514753938?text=" + encodeURIComponent(message), "_blank");
}

function searchProducts() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const products = document.querySelectorAll(".product-card");

  products.forEach(function(product) {
    const name = product.getAttribute("data-name").toLowerCase();

    if (name.includes(input)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}

function filterCategory(category) {
  const products = document.querySelectorAll(".product-card");

  products.forEach(function(product) {
    const name = product.getAttribute("data-name").toLowerCase();

    if (name.includes(category)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });

  document.getElementById("products").scrollIntoView();
}

function showAllProducts() {
  const products = document.querySelectorAll(".product-card");

  products.forEach(function(product) {
    product.style.display = "block";
  });

  document.getElementById("products").scrollIntoView();
}

function increaseQuantity() {
  quantity++;
  document.getElementById("quantity").textContent = quantity;
}

function decreaseQuantity() {
  if (quantity > 1) {
    quantity--;
    document.getElementById("quantity").textContent = quantity;
  }
}

function formatPrice(price) {
  return price.toLocaleString("tr-TR");
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  alert("Mesajınız başarıyla gönderildi. En kısa sürede sizinle iletişime geçeceğiz.");

  this.reset();
});

let timerSeconds = 5 * 60 * 60 + 2 * 60;

function updateTimer() {
  const hours = Math.floor(timerSeconds / 3600);
  const minutes = Math.floor((timerSeconds % 3600) / 60);
  const seconds = timerSeconds % 60;

  document.getElementById("timer").textContent =
    String(hours).padStart(2, "0") + " : " +
    String(minutes).padStart(2, "0") + " : " +
    String(seconds).padStart(2, "0");

  if (timerSeconds > 0) {
    timerSeconds--;
  }
}

setInterval(updateTimer, 1000);
updateTimer();