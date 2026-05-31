const Cart = {
  get() {
    return JSON.parse(localStorage.getItem('bikeCart') || '[]');
  },
  save(items) {
    localStorage.setItem('bikeCart', JSON.stringify(items));
    Cart.updateBadge();
  },
  add(bikeId) {
    const items = Cart.get();
    if (!items.find(i => i.id === bikeId)) {
      items.push({ id: bikeId });
      Cart.save(items);
      return true;
    }
    return false;
  },
  remove(bikeId) {
    const items = Cart.get().filter(i => i.id !== bikeId);
    Cart.save(items);
  },
  has(bikeId) {
    return Cart.get().some(i => i.id === bikeId);
  },
  count() {
    return Cart.get().length;
  },
  clear() {
    localStorage.removeItem('bikeCart');
    Cart.updateBadge();
  },
  updateBadge() {
    const badge = document.getElementById('cart-badge');
    if (badge) {
      const count = Cart.count();
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }
  },
  getItems() {
    return Cart.get().map(i => getBikeById(i.id)).filter(Boolean);
  },
  total() {
    return Cart.getItems().reduce((sum, b) => sum + b.price, 0);
  }
};
