function scrollToProducts() {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

function buy(product) {
  alert(`✅ Thank you for purchasing the ${product}!`);
}
