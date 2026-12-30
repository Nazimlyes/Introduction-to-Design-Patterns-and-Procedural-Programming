let cart = [];

function addItem(name, quantity, price) {
  cart.push({ name, quantity, price });
}

function viewCart() {
  if (cart.length === 0) {
    console.log("Cart is empty Total: 0.00 TND");
    return;
  }
  let total = 0;
  const parts = [];
  for (const item of cart) {
    const sub = item.quantity * item.price;
    total += sub;
    parts.push(`${item.name} (x${item.quantity}) - ${sub.toFixed(2)} TND`);
  }
  console.log(`${parts.join(" ")} Total: ${total.toFixed(2)} TND`);
}

function removeItem(name) {
  cart = cart.filter(item => item.name !== name);
}

function clearCart() {
  cart = [];
}

addItem("Apple", 2, 1.5);
addItem("Orange", 3, 2.0);
viewCart();
removeItem("Apple");
viewCart();
clearCart();
viewCart();
