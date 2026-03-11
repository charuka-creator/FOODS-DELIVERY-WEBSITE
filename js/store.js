const DEFAULT_CATEGORIES = [
  "Rice and Curry",
  "Kottu", 
  "Fried Rice", 
  "Noodles", 
  "Biriyani", 
  "Bakery Items", 
  "Short Eats", 
  "Juice",
  "Birthday Cakes",
  "Other Cakes",
  "Sweets",
  "Awurudu Kewili"
];

const DEFAULT_ITEMS = [
  { id: "k1", name: "Chicken Kottu", category: "Kottu", price: 800, halfPrice: 450, hasPortions: true, image: "images/chicken_kottu.png", available: true },
  { id: "k2", name: "Cheese Kottu", category: "Kottu", price: 1000, halfPrice: 550, hasPortions: true, image: "images/chicken_kottu.png", available: true },
  { id: "k3", name: "Vegetable Kottu", category: "Kottu", price: 600, halfPrice: 350, hasPortions: true, image: "images/chicken_kottu.png", available: true },
  { id: "f1", name: "Chicken Fried Rice", category: "Fried Rice", price: 900, halfPrice: 500, hasPortions: true, image: "images/fried_rice.png", available: true },
  { id: "f2", name: "Mixed Fried Rice", category: "Fried Rice", price: 1100, halfPrice: 600, hasPortions: true, image: "images/fried_rice.png", available: true },
  { id: "n1", name: "Seafood Noodles", category: "Noodles", price: 1200, halfPrice: 650, hasPortions: true, image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cb431?auto=format&fit=crop&w=800&q=80", available: true },
  { id: "n2", name: "Chicken Noodles", category: "Noodles", price: 900, halfPrice: 500, hasPortions: true, image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=80", available: true },
  { id: "b1", name: "Chicken Biriyani", category: "Biriyani", price: 1500, halfPrice: 800, hasPortions: true, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80", available: true },
  { id: "b2", name: "Mutton Biriyani", category: "Biriyani", price: 1800, halfPrice: 950, hasPortions: true, image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=800&q=80", available: true },
  { id: "bk1", name: "Fish Bun (Maalu Paan)", category: "Bakery Items", price: 120, image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=800&q=80", available: true },
  { id: "bk2", name: "Chicken Roll", category: "Bakery Items", price: 150, image: "https://images.unsplash.com/photo-1594910243286-9acdf564f27c?auto=format&fit=crop&w=800&q=80", available: true },
  { id: "s1", name: "Chicken Cutlets (2)", category: "Short Eats", price: 150, image: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?auto=format&fit=crop&w=800&q=80", available: true },
  { id: "s2", name: "Egg Pastry", category: "Short Eats", price: 120, image: "https://images.unsplash.com/photo-1616766469614-252fcac3f05b?auto=format&fit=crop&w=800&q=80", available: true },
  { id: "j1", name: "Papaya Juice", category: "Juice", price: 300, image: "https://images.unsplash.com/photo-1600271500115-4ba8cf782d49?auto=format&fit=crop&w=800&q=80", available: true },
  { id: "j2", name: "Lime & Mint", category: "Juice", price: 250, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80", available: true },
  { id: "c1", name: "Chocolate Fudge Cake", category: "Birthday Cakes", price: 3500, halfPrice: 1800, hasPortions: true, image: "images/chocolate_cake.png", available: true, desc: "Rich chocolate layers with fudgy icing." },
  { id: "c2", name: "Vanilla Ribbon Cake", category: "Birthday Cakes", price: 2800, halfPrice: 1500, hasPortions: true, image: "images/chocolate_cake.png", available: true, desc: "Classic ribbon cake with vanilla buttercream." },
  { id: "c3", name: "Black Forest", category: "Other Cakes", price: 3200, halfPrice: 1700, hasPortions: true, image: "images/chocolate_cake.png", available: true, desc: "Choc sponge with cherries and cream." },
  { id: "sw1", name: "Pani Walalu (5 Pieces)", category: "Sweets", price: 400, image: "images/awurudu_kewili.png", available: true, desc: "Traditional sweet dipped in treacle." },
  { id: "sw2", name: "Kalu Dodol (500g)", category: "Awurudu Kewili", price: 800, image: "images/awurudu_kewili.png", available: true, desc: "Rich traditional sweet made of coconut milk and jaggery." },
  { id: "sw3", name: "Kokis (10 Pieces)", category: "Awurudu Kewili", price: 600, image: "images/awurudu_kewili.png", available: true, desc: "Crispy and savory traditional new year treat." },
];

const DEFAULT_RICE_AND_CURRY = {
  date: new Date().toISOString().split('T')[0],
  menuDescription: "Sri Lankan traditional Rice and Curry. Comes with Samba Rice, Chicken Curry, Dhal, Pol Sambol, and Ala Theldala. Option for Fish or Egg is also available.",
  image: "https://images.unsplash.com/photo-1642823678007-427c3da42a19?auto=format&fit=crop&w=800&q=80",
  available: true,
  price: 550
};

class Store {
  constructor() {
    this.init();
  }

  init() {
    if (!localStorage.getItem('greenhut_categories')) {
      localStorage.setItem('greenhut_categories', JSON.stringify(DEFAULT_CATEGORIES));
    } else {
      let cats = JSON.parse(localStorage.getItem('greenhut_categories'));
      let newCats = ["Birthday Cakes", "Other Cakes", "Sweets", "Awurudu Kewili"];
      let modified = false;
      newCats.forEach(c => {
         if (!cats.includes(c)) { cats.push(c); modified = true; }
      });
      if (modified) localStorage.setItem('greenhut_categories', JSON.stringify(cats));
    }
    if (!localStorage.getItem('greenhut_items')) {
      localStorage.setItem('greenhut_items', JSON.stringify(DEFAULT_ITEMS));
    }
    if (!localStorage.getItem('greenhut_rice_curry')) {
      localStorage.setItem('greenhut_rice_curry', JSON.stringify(DEFAULT_RICE_AND_CURRY));
    }
    if (!localStorage.getItem('greenhut_cart')) {
      localStorage.setItem('greenhut_cart', JSON.stringify([]));
    }
    if (!localStorage.getItem('greenhut_shop_open')) {
      localStorage.setItem('greenhut_shop_open', 'true');
    }
    if (!localStorage.getItem('greenhut_delivery_available')) {
      localStorage.setItem('greenhut_delivery_available', 'true');
    }
  }

  getShopStatus() {
    return localStorage.getItem('greenhut_shop_open') === 'true';
  }

  setShopStatus(isOpen) {
    localStorage.setItem('greenhut_shop_open', isOpen ? 'true' : 'false');
    window.dispatchEvent(new Event('shopStatusChanged'));
  }

  getDeliveryStatus() {
    return localStorage.getItem('greenhut_delivery_available') === 'true';
  }

  setDeliveryStatus(isAvailable) {
    localStorage.setItem('greenhut_delivery_available', isAvailable ? 'true' : 'false');
    window.dispatchEvent(new Event('deliveryStatusChanged'));
  }

  getItems() {
    return JSON.parse(localStorage.getItem('greenhut_items'));
  }
  
  getAvailableItems() {
    return this.getItems().filter(item => item.available);
  }

  getCategories() {
    return JSON.parse(localStorage.getItem('greenhut_categories'));
  }

  getRiceAndCurry() {
    return JSON.parse(localStorage.getItem('greenhut_rice_curry'));
  }

  // Admin Methods
  addCategory(name) {
      const cats = this.getCategories();
      if(!cats.includes(name)) {
          cats.push(name);
          localStorage.setItem('greenhut_categories', JSON.stringify(cats));
          return true;
      }
      return false;
  }

  addItem(item) {
      const items = this.getItems();
      item.id = 'item_' + Date.now();
      item.available = true;
      items.push(item);
      localStorage.setItem('greenhut_items', JSON.stringify(items));
      return item;
  }

  updateItemAvailability(id, isAvailable) {
    const items = this.getItems();
    const itemIndex = items.findIndex(i => i.id === id);
    if (itemIndex > -1) {
      items[itemIndex].available = isAvailable;
      localStorage.setItem('greenhut_items', JSON.stringify(items));
      return true;
    }
    return false;
  }

  updateRiceAndCurry(data) {
    localStorage.setItem('greenhut_rice_curry', JSON.stringify(data));
  }

  updateItem(id, updatedData) {
      let items = this.getItems();
      let index = items.findIndex(i => i.id === id);
      if(index !== -1) {
          items[index] = { ...items[index], ...updatedData };
          localStorage.setItem('greenhut_items', JSON.stringify(items));
      }
  }

  deleteItem(id) {
      let items = this.getItems();
      items = items.filter(i => i.id !== id);
      localStorage.setItem('greenhut_items', JSON.stringify(items));
      
      // Also remove from cart if it's there
      let cart = this.getCart();
      let newCart = cart.filter(i => {
          // Check if cartId strictly starts with this itemId or equals it
          return i.id !== id; 
      });
      if(cart.length !== newCart.length) {
          localStorage.setItem('greenhut_cart', JSON.stringify(newCart));
          window.dispatchEvent(new Event('cartUpdated'));
      }
      return true;
  }

  // Cart Methods
  getCart() {
    return JSON.parse(localStorage.getItem('greenhut_cart'));
  }

  addToCart(item, quantity = 1, portion = null) {
    const cart = this.getCart();
    // Unique ID for cart item considering portion
    let cartId = portion ? `${item.id}_${portion}` : item.id;
    
    // Check if same item with same portion already in cart
    const existingIndex = cart.findIndex(i => i.cartId === cartId);
    
    if (existingIndex > -1) {
      cart[existingIndex].quantity += quantity;
    } else {
      // Modify name to include portion if exists
      let cartName = portion ? `${item.name} (${portion})` : item.name;
      cart.push({ ...item, name: cartName, cartId, quantity, portion });
    }
    localStorage.setItem('greenhut_cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));
  }

  removeFromCart(cartId) {
    let cart = this.getCart();
    cart = cart.filter(i => (i.cartId || i.id) !== cartId); // fallback to i.id for older cart items
    localStorage.setItem('greenhut_cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));
  }
  
  updateCartQuantity(cartId, quantity) {
      let cart = this.getCart();
      let item = cart.find(i => (i.cartId || i.id) === cartId);
      if(item) {
          item.quantity = quantity;
          if(item.quantity <= 0) {
              cart = cart.filter(i => (i.cartId || i.id) !== cartId);
          }
          localStorage.setItem('greenhut_cart', JSON.stringify(cart));
          window.dispatchEvent(new Event('cartUpdated'));
      }
  }

  clearCart() {
    localStorage.setItem('greenhut_cart', JSON.stringify([]));
    window.dispatchEvent(new Event('cartUpdated'));
  }
  
  getCartTotal() {
      return this.getCart().reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }
}

const store = new Store();
window.store = store; // attach to window for global access
