const CartModule = (function () {
  let items = [];

  function addItem(name, quantity, price) {
    items.push({ name, quantity, price });
  }

  function viewCart() {
    if (items.length === 0) {
      console.log("Cart is empty Total: 0.00 TND");
      return;
    }
    let total = 0;
    const parts = [];
    for (const item of items) {
      const sub = item.quantity * item.price;
      total += sub;
      parts.push(`${item.name} (x${item.quantity}) - ${sub.toFixed(2)} TND`);
    }
    console.log(`${parts.join(" ")} Total: ${total.toFixed(2)} TND`);
  }

  function removeItem(name) {
    items = items.filter(item => item.name !== name);
  }

  function clearCart() {
    items = [];
  }

  return {
    addItem,
    viewCart,
    removeItem,
    clearCart
  };
})();

CartModule.addItem("Apple", 2, 1.5);
CartModule.addItem("Orange", 3, 2.0);
CartModule.viewCart();
CartModule.removeItem("Apple");
CartModule.viewCart();
CartModule.clearCart();
CartModule.viewCart();
