
/* ==========================================
   ROYAL LUXE - JAVASCRIPT ES6 + EVENTS
   PRODUCTS, FILTERS, CART, WISHLIST, QUICK VIEW
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  // ========================================
  // 1. PRODUCT DATABASE
  // ========================================

  const products = [
    // WOMEN'S COLLECTION
    {
      id: 1,
      name: "Royal Bridal Collection",
      category: "bridal",
      label: "BRIDAL COLLECTION",
      price: 285000,
      image: "./Assets/bridal_collection.png",
      description: "An exquisite bridal jewellery collection designed for unforgettable royal celebrations."
    },
    {
      id: 2,
      name: "Diamond Bracelet",
      category: "diamond",
      label: "DIAMOND COLLECTION",
      price: 125000,
      image: "./Assets/diamond_bracelet.png",
      description: "A beautiful diamond bracelet that adds a refined touch of elegance to every look."
    },
    {
      id: 3,
      name: "Diamond Gold Bangles",
      category: "gold",
      label: "GOLD COLLECTION",
      price: 195000,
      image: "./Assets/diamond_goldbangles.png",
      description: "Elegant gold bangles with delicate diamond-inspired detailing."
    },
    {
      id: 4,
      name: "Diamond Necklace",
      category: "diamond",
      label: "DIAMOND COLLECTION",
      price: 225000,
      image: "./Assets/diamond_necklace.png",
      description: "A statement necklace created to bring brilliance and sophistication to special occasions."
    },
    {
      id: 5,
      name: "Royal Jewellery Set",
      category: "bridal",
      label: "ROYAL COLLECTION",
      price: 350000,
      image: "./Assets/royal_set.png",
      description: "A magnificent jewellery set inspired by traditional royal craftsmanship."
    },
    {
      id: 6,
      name: "Ruby Diamond Necklace",
      category: "ruby",
      label: "RUBY COLLECTION",
      price: 275000,
      image: "./Assets/ruby_diamonnecklace.png",
      description: "A rich ruby-inspired necklace with elegant diamond detailing."
    },
    {
      id: 7,
      name: "Ruby Heart Locket",
      category: "ruby",
      label: "RUBY COLLECTION",
      price: 85000,
      image: "./Assets/ruby_heartlocket.png",
      description: "A graceful heart-shaped locket with a beautiful ruby-inspired finish."
    },
    {
      id: 8,
      name: "Ruby Diamond Ring",
      category: "ruby",
      label: "RUBY COLLECTION",
      price: 95000,
      image: "./Assets/ruby_ring.png",
      description: "A striking ring featuring a rich ruby-inspired centre and sparkling accents."
    },
    {
      id: 9,
      name: "Twisted Gold Rings",
      category: "gold",
      label: "GOLD COLLECTION",
      price: 75000,
      image: "./Assets/twisted_goldrings.png",
      description: "A modern twisted gold ring design for effortless everyday elegance."
    },

    // MEN'S COLLECTION
    {
      id: 10,
      name: "Royal Gold Chain",
      category: "men",
      label: "MEN'S CHAINS",
      price: 85000,
      image: "./Assets/men_chain.png",
      description: "A bold gold chain designed to give every gentleman a distinctive look."
    },
    {
      id: 11,
      name: "Gentleman's Watch Collection",
      category: "men",
      label: "LUXURY WATCHES",
      price: 185000,
      image: "./Assets/men_dresswatchcollection.png",
      description: "A refined collection of dress watches for timeless formal style."
    },
    {
      id: 12,
      name: "Imperial Men's Jewellery",
      category: "men",
      label: "ROYAL ACCESSORIES",
      price: 125000,
      image: "./Assets/men_jewelry1.png",
      description: "A distinctive men's jewellery selection with a premium royal finish."
    },
    {
      id: 13,
      name: "Royal Signet Ring",
      category: "men",
      label: "MEN'S RINGS",
      price: 65000,
      image: "./Assets/men_ring.png",
      description: "A statement signet ring with a bold and elegant design."
    },
    {
      id: 14,
      name: "Diamond Men's Ring",
      category: "men",
      label: "DIAMOND RINGS",
      price: 95000,
      image: "./Assets/men_ring2.png",
      description: "A sophisticated men's ring featuring a striking diamond-inspired design."
    },
    {
      id: 15,
      name: "Classic Royal Watch",
      category: "men",
      label: "LUXURY WATCHES",
      price: 225000,
      image: "./Assets/men_watch.png",
      description: "A classic luxury watch for the modern gentleman."
    },
    {
      id: 16,
      name: "Silver Diamond Watch",
      category: "men",
      label: "DIAMOND WATCHES",
      price: 195000,
      image: "./Assets/silver_diamondmenwatch.png",
      description: "A sophisticated silver-tone men's watch with sparkling diamond details."
    },
    {
      id: 17,
      name: "Gold Diamond Watch",
      category: "men",
      label: "GOLD DIAMOND WATCHES",
      price: 285000,
      image: "./Assets/gold_diamond watch.png",
      description: "A luxurious gold-tone watch with diamond-inspired detailing and a bold presence."
    },
    {
      id: 18,
      name: "Royal Gold Watch",
      category: "men",
      label: "ROYAL WATCHES",
      price: 325000,
      image: "./Assets/royal_watch.png",
      description: "An elegant royal gold watch made for a distinctive gentleman's collection."
    }
  ];

  // ========================================
  // 2. SELECT HTML ELEMENTS
  // ========================================

  const collectionGrid = document.getElementById("collectionGrid");
  const menProductGrid = document.getElementById("menProductGrid");
  const filters = document.getElementById("filters");
  const sortSelect = document.getElementById("sortSelect");
  const noResults = document.getElementById("noResults");

  const searchToggle = document.getElementById("searchToggle");
  const searchPanel = document.getElementById("searchPanel");
  const searchClose = document.getElementById("searchClose");
  const searchInput = document.getElementById("searchInput");

  const cartToggle = document.getElementById("cartToggle");
  const cartClose = document.getElementById("cartClose");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartOverlay = document.getElementById("cartOverlay");
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");
  const checkoutBtn = document.getElementById("checkoutBtn");

  const quickModal = document.getElementById("quickModal");
  const modalClose = document.getElementById("modalClose");
  const modalImage = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const modalCategory = document.getElementById("modalCategory");
  const modalDescription = document.getElementById("modalDescription");
  const modalPrice = document.getElementById("modalPrice");
  const modalAddBtn = document.getElementById("modalAddBtn");

  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toastMessage");

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  const newsletterForm = document.getElementById("newsletterForm");
  const menShopBtn = document.getElementById("menShopBtn");

  // ========================================
  // 3. APPLICATION STATE
  // ========================================

  let cart = [];
  let wishlist = new Set();
  let activeCategory = "all";
  let searchTerm = "";
  let selectedProduct = null;
  let toastTimer;

  const money = amount =>
    `Rs. ${amount.toLocaleString("en-PK")}`;

  // ========================================
  // 4. PRODUCT CARD TEMPLATE
  // ========================================

  const createProductCard = product => `
    <article class="collection-card" data-id="${product.id}">
      <div class="collection-image">

        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >

        <button
          class="wishlist-btn ${wishlist.has(product.id) ? "liked" : ""}"
          data-wishlist="${product.id}"
          aria-label="Add to wishlist"
        >
          ${wishlist.has(product.id) ? "♥" : "♡"}
        </button>

        <button
          class="quick-view"
          data-quick="${product.id}"
        >
          QUICK VIEW
        </button>

      </div>

      <div class="collection-info">
        <span class="card-category">${product.label}</span>

        <h3>${product.name}</h3>

        <p class="product-description">
          ${product.description}
        </p>

        <p class="price">${money(product.price)}</p>

        <button
          class="add-btn"
          data-add="${product.id}"
        >
          ADD TO BAG <i class="fas fa-shopping-bag"></i>
        </button>
      </div>
    </article>
  `;

  // ========================================
  // 5. RENDER PRODUCTS
  // ========================================

  const renderProducts = () => {
    const womenProducts = products.filter(
      product => product.category !== "men"
    );

    const menProducts = products.filter(
      product => product.category === "men"
    );

    collectionGrid.innerHTML = womenProducts
      .map(createProductCard)
      .join("");

    menProductGrid.innerHTML = menProducts
      .map(createProductCard)
      .join("");

    applyFilters();
  };

  // ========================================
  // 6. CATEGORY FILTERING
  // ========================================

  const applyFilters = () => {
    const cards = document.querySelectorAll(".collection-card");
    let visibleCount = 0;

    cards.forEach(card => {
      const productId = Number(card.dataset.id);
      const product = products.find(item => item.id === productId);

      const categoryMatch =
        activeCategory === "all" ||
        product.category === activeCategory;

      const searchMatch =
        product.name.toLowerCase().includes(searchTerm) ||
        product.label.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm);

      const visible = categoryMatch && searchMatch;

      card.style.display = visible ? "" : "none";

      if (visible) visibleCount++;
    });

    noResults.style.display =
      visibleCount === 0 ? "block" : "none";
  };

  filters.addEventListener("click", event => {
    const button = event.target.closest(".filter-btn");

    if (!button) return;

    activeCategory = button.dataset.filter;

    if (activeCategory === "men") {
      document.getElementById("menCollection").scrollIntoView({
        behavior: "smooth"
      });

      return;
    }

    filters.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");
    applyFilters();
  });

  // ========================================
  // 7. SORT PRODUCTS
  // ========================================

  sortSelect.addEventListener("change", () => {
    const sortValue = sortSelect.value;

    const sortProducts = (a, b) => {
      if (sortValue === "low") return a.price - b.price;
      if (sortValue === "high") return b.price - a.price;

      if (sortValue === "name") {
        return a.name.localeCompare(b.name);
      }

      return a.id - b.id;
    };

    const womenProducts = products
      .filter(product => product.category !== "men")
      .sort(sortProducts);

    const menProducts = products
      .filter(product => product.category === "men")
      .sort(sortProducts);

    collectionGrid.innerHTML =
      womenProducts.map(createProductCard).join("");

    menProductGrid.innerHTML =
      menProducts.map(createProductCard).join("");

    applyFilters();
  });

  // ========================================
  // 8. SEARCH
  // ========================================

  searchToggle.addEventListener("click", () => {
    searchPanel.classList.toggle("active");

    if (searchPanel.classList.contains("active")) {
      searchInput.focus();
    }
  });

  searchClose.addEventListener("click", () => {
    searchPanel.classList.remove("active");
    searchInput.value = "";
    searchTerm = "";
    applyFilters();
  });

  searchInput.addEventListener("input", () => {
    searchTerm = searchInput.value.trim().toLowerCase();
    applyFilters();
  });

  // ========================================
  // 9. TOAST MESSAGE
  // ========================================

  const showToast = message => {
    toastMessage.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  };

  // ========================================
  // 10. ADD PRODUCT TO CART
  // ========================================

  const addToCart = productId => {
    const product = products.find(
      item => item.id === Number(productId)
    );

    if (!product) return;

    const existingItem = cart.find(
      item => item.id === product.id
    );

    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({
        ...product,
        quantity: 1
      });
    }

    renderCart();
    showToast(`${product.name} added to your bag`);
  };

  // ========================================
  // 11. CART RENDERING
  // ========================================

  const renderCart = () => {
    const totalQuantity = cart.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    const totalPrice = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = money(totalPrice);

    if (cart.length === 0) {
      cartItems.innerHTML = `
        <p class="empty-cart">
          Your shopping bag is empty.
        </p>
      `;
      return;
    }

    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">

        <img src="${item.image}" alt="${item.name}">

        <div>
          <h4>${item.name}</h4>

          <p class="cart-item-price">
            ${money(item.price)}
          </p>

          <div class="quantity-controls">
            <button data-decrease="${item.id}">−</button>
            <span>${item.quantity}</span>
            <button data-increase="${item.id}">+</button>
          </div>
        </div>

        <button
          class="remove-item"
          data-remove="${item.id}"
          aria-label="Remove product"
        >
          <i class="fas fa-trash"></i>
        </button>

      </div>
    `).join("");
  };

  // ========================================
  // 12. CART QUANTITY + REMOVE EVENTS
  // ========================================

  cartItems.addEventListener("click", event => {
    const increaseButton = event.target.closest("[data-increase]");
    const decreaseButton = event.target.closest("[data-decrease]");
    const removeButton = event.target.closest("[data-remove]");

    if (increaseButton) {
      const item = cart.find(
        product => product.id === Number(increaseButton.dataset.increase)
      );

      if (item) item.quantity++;
    }

    if (decreaseButton) {
      const item = cart.find(
        product => product.id === Number(decreaseButton.dataset.decrease)
      );

      if (item) {
        item.quantity--;

        if (item.quantity <= 0) {
          cart = cart.filter(product => product.id !== item.id);
        }
      }
    }

    if (removeButton) {
      const id = Number(removeButton.dataset.remove);

      cart = cart.filter(product => product.id !== id);
      showToast("Product removed from your bag");
    }

    renderCart();
  });

  // ========================================
  // 13. OPEN AND CLOSE CART
  // ========================================

  const openCart = () => {
    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");
    document.body.classList.add("no-scroll");
  };

  const closeCart = () => {
    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active");
    document.body.classList.remove("no-scroll");
  };

  cartToggle.addEventListener("click", openCart);
  cartClose.addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);

  // ========================================
  // 14. QUICK VIEW
  // ========================================

  const openQuickView = productId => {
    selectedProduct = products.find(
      product => product.id === Number(productId)
    );

    if (!selectedProduct) return;

    modalImage.src = selectedProduct.image;
    modalImage.alt = selectedProduct.name;
    modalTitle.textContent = selectedProduct.name;
    modalCategory.textContent = selectedProduct.label;
    modalDescription.textContent = selectedProduct.description;
    modalPrice.textContent = money(selectedProduct.price);

    quickModal.classList.add("active");
    document.body.classList.add("no-scroll");
  };

  const closeQuickView = () => {
    quickModal.classList.remove("active");
    document.body.classList.remove("no-scroll");
    selectedProduct = null;
  };

  modalClose.addEventListener("click", closeQuickView);

  quickModal.addEventListener("click", event => {
    if (event.target === quickModal) {
      closeQuickView();
    }
  });

  modalAddBtn.addEventListener("click", () => {
    if (!selectedProduct) return;

    addToCart(selectedProduct.id);
    closeQuickView();
    openCart();
  });

  // ========================================
  // 15. WISHLIST
  // ========================================

  const toggleWishlist = productId => {
    const id = Number(productId);

    if (wishlist.has(id)) {
      wishlist.delete(id);
      showToast("Removed from your wishlist");
    } else {
      wishlist.add(id);
      showToast("Added to your wishlist");
    }

    document.querySelectorAll(`[data-wishlist="${id}"]`).forEach(button => {
      button.classList.toggle("liked", wishlist.has(id));
      button.textContent = wishlist.has(id) ? "♥" : "♡";
    });
  };

  // ========================================
  // 16. PRODUCT EVENT DELEGATION
  // ========================================

  document.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add]");
    const quickButton = event.target.closest("[data-quick]");
    const wishlistButton = event.target.closest("[data-wishlist]");

    if (addButton) {
      addToCart(addButton.dataset.add);
    }

    if (quickButton) {
      openQuickView(quickButton.dataset.quick);
    }

    if (wishlistButton) {
      toggleWishlist(wishlistButton.dataset.wishlist);
    }
  });

  // ========================================
  // 17. MOBILE MENU
  // ========================================

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-times");
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");

      const icon = menuToggle.querySelector("i");
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
    });
  });

  // ========================================
  // 18. MEN'S COLLECTION BUTTON
  // ========================================

  menShopBtn.addEventListener("click", () => {
    document.getElementById("menProductGrid").scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });

  // ========================================
  // 19. NEWSLETTER DEMO
  // ========================================

  newsletterForm.addEventListener("submit", event => {
    event.preventDefault();

    const email = document.getElementById("newsletterEmail").value.trim();

    if (!email) return;

    showToast("Thank you for joining the Royal World!");
    newsletterForm.reset();
  });

  // ========================================
  // 20. CHECKOUT DEMO
  // ========================================

  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Your shopping bag is empty");
      return;
    }

    closeCart();
    showToast("Your royal selection is ready!");
  });

  // ========================================
  // 21. GOLD DUST PARTICLES
  // ========================================

  const goldDust = document.getElementById("goldDust");

  for (let i = 0; i < 55; i++) {
    const particle = document.createElement("span");

    particle.className = "dust";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${7 + Math.random() * 12}s`;
    particle.style.animationDelay = `${Math.random() * 12}s`;
    particle.style.width = `${1 + Math.random() * 3}px`;
    particle.style.height = particle.style.width;

    goldDust.appendChild(particle);
  }

  // ========================================
  // 22. KEYBOARD CONTROLS
  // ========================================

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeCart();
      closeQuickView();
      searchPanel.classList.remove("active");
      navLinks.classList.remove("active");
    }
  });

  // ========================================
  // 23. INITIALIZE WEBSITE
  // ========================================

  renderProducts();
  renderCart();

  console.log("ROYAL LUXE website initialized successfully.");
  console.log(`Total products: ${products.length}`);

});
