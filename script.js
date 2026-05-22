let cart = 0;

function addToCart(name) {
  cart++;

  document.getElementById("cart-count").innerText = cart;

  showToast(name + " added to cart");
}

function openCart() {
  showToast("Cart Items: " + cart);
}

function showToast(text) {
  let toast = document.getElementById("toast-box");
  let toastText = document.getElementById("toast-text");

  toast.style.display = "block";
  toastText.innerText = text;

  setTimeout(function () {
    toast.style.display = "none";
  }, 2000);
}

function filterProducts(button, category) {
  let buttons = document.querySelectorAll(".cat");

  buttons.forEach(function (btn) {
    btn.classList.remove("active");
  });

  button.classList.add("active");

  let products = document.querySelectorAll(".product-item");

  products.forEach(function (item) {
    if (category == "all") {
      item.style.display = "block";
    }
    else if (item.dataset.cat == category) {
      item.style.display = "block";
    }
    else {
      item.style.display = "none";
    }
  });
}

function scrollToProducts() {
  document.getElementById("products").scrollIntoView({
    behavior: "smooth"
  });
}

window.addEventListener("scroll", function () {
  let topBtn = document.getElementById("topBtn");

  if (window.scrollY > 300) {
    topBtn.style.display = "block";
  }
  else {
    topBtn.style.display = "none";
  }
});

let topBtn = document.getElementById("topBtn");

topBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});