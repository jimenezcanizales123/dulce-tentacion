/* ==========================================================================
   DULCE TENTACIÓN 1102 - LÓGICA INTERACTIVA Y GESTIÓN DE PRODUCTOS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Catálogo Base de Productos con las imágenes reales de la carpeta /imagenes
  const products = [
    {
      id: 1,
      name: 'Mantecada',
      category: 'panes',
      price: 0,
      image: 'imagenes/producto_1.jpg',
      badge: 'Popular',
      rating: 4.9,
      description: 'Deliciosa mantecada artesanal horneada. El precio varía según el tamaño.',
      ingredients: 'Harina de trigo, mantequilla, azúcar, huevo, esencia de vainilla, sal marina.'
    },
    {
      id: 2,
      name: 'Torta Tres Leches',
      category: 'reposteria',
      price: 50000,
      image: 'imagenes/producto_2.jpg',
      badge: 'Destacado',
      rating: 4.8,
      description: 'Torta tres leches artesanal con bizcocho suave bañado en crema de leche, leche condensada y leche evaporada. Cubierta con nata y decorada al gusto.',
      ingredients: 'Leche condensada, leche evaporada, crema de leche, huevo, harina, azúcar, vainilla.'
    },
    {
      id: 3,
      name: 'Torta Tres Leches',
      category: 'reposteria',
      price: 50000,
      image: 'imagenes/producto_3.jpg',
      badge: 'Especial',
      rating: 5.0,
      description: 'Deliciosa torta tres leches artesanal, esponjosa y empapada en crema de leche, leche condensada y leche evaporada. Cubierta con nata suave.',
      ingredients: 'Leche condensada, leche evaporada, crema de leche, huevo, harina, azúcar, esencia de vainilla.'
    },
    {
      id: 4,
      name: 'Torta Tres Leches',
      category: 'reposteria',
      price: 50000,
      image: 'imagenes/producto_4.jpg',
      badge: 'Saludable',
      rating: 4.7,
      description: 'Torta tres leches fresquita con toque especial de la casa. Bizcocho esponjoso bañado en tres leches y decorada con frutas naturales.',
      ingredients: 'Leche condensada, leche evaporada, crema de leche, huevo, harina, azúcar, frutas naturales.'
    },
    {
      id: 5,
      name: 'Torta Tres Leches',
      category: 'reposteria',
      price: 50000,
      image: 'imagenes/producto_5.jpg',
      badge: 'Top Seller',
      rating: 4.9,
      description: 'Exquisita torta tres leches con bizcocho suave empapado en tres tipos de leche. Decorada con frutas frescas de temporada.',
      ingredients: 'Leche condensada, leche evaporada, crema de leche, huevo, harina, azúcar, frutas frescas.'
    },
    {
      id: 6,
      name: 'Torta Tres Leches',
      category: 'reposteria',
      price: 50000,
      image: 'imagenes/producto_6.jpg',
      badge: 'Recén Horneado',
      rating: 4.8,
      description: 'Torta tres leches recién preparada con ingredientes frescos. Bizcocho húmedo bañado en mezcla de tres leches y cubierta con crema suave.',
      ingredients: 'Leche condensada, leche evaporada, crema de leche, huevo, harina, azúcar, vainilla.'
    },
    {
      id: 7,
      name: 'Torta Tres Leches',
      category: 'reposteria',
      price: 50000,
      image: 'imagenes/producto_7.jpg',
      badge: 'Dulce',
      rating: 4.9,
      description: 'Torta tres leches con bizcocho suave y esponjoso, empapado en mezcla de tres tipos de leche. Decorada con nata y canela.',
      ingredients: 'Leche condensada, leche evaporada, crema de leche, huevo, harina, azúcar, canela, vainilla.'
    },
    {
      id: 8,
      name: 'Torta Tres Leches',
      category: 'reposteria',
      price: 50000,
      image: 'imagenes/producto_8.jpg',
      badge: 'Tradicional',
      rating: 4.8,
      description: 'Clásica torta tres leches artesanal de la casa, hecha con amor. Bizcocho húmedo bañado en tres leches y cubierto con merengue suave.',
      ingredients: 'Leche condensada, leche evaporada, crema de leche, huevo, harina, azúcar, esencia de vainilla.'
    },
    {
      id: 9,
      name: 'Torta Tres Leches',
      category: 'reposteria',
      price: 50000,
      image: 'imagenes/producto_9.jpg',
      badge: 'Para Compartir',
      rating: 4.7,
      description: 'Torta tres leches ideal para compartir en familia. Suave y cremosa, bañada en tres tipos de leche y decorada con coco rallado.',
      ingredients: 'Leche condensada, leche evaporada, crema de leche, huevo, harina, azúcar, coco rallado.'
    },
    {
      id: 10,
      name: 'Torta Tres Leches',
      category: 'reposteria',
      price: 50000,
      image: 'imagenes/producto_10.jpg',
      badge: 'Refrescante',
      rating: 4.9,
      description: 'Torta tres leches especial de la casa, fría y cremosa. Empapada en tres leches y decorada con frutas tropicales de temporada.',
      ingredients: 'Leche condensada, leche evaporada, crema de leche, huevo, harina, frutas tropicales, azúcar.'
    },
    {
      id: 11,
      name: 'Torta Tres Leches',
      category: 'reposteria',
      price: 50000,
      image: 'imagenes/producto_11.jpg',
      badge: 'Favorito',
      rating: 5.0,
      description: 'Torta tres leches especial de edición limitada. La combinación perfecta de tres leches con un toque único de la casa. ¡La favorita de nuestros clientes!',
      ingredients: 'Leche condensada, leche evaporada, crema de leche, huevo, harina, azúcar, esencia de vainilla.'
    },
    {
      id: 12,
      name: 'Pan Rollito Especial',
      category: 'panes',
      price: 2000,
      image: 'imagenes/pan_1.jpg',
      badge: 'Recién Horneado',
      rating: 4.9,
      description: 'Pan rollito suave y esponjoso, horneado diariamente con mantequilla y harina de primera calidad.',
      ingredients: 'Harina de trigo, mantequilla, leche, huevo, levadura, pizca de sal.'
    },
    {
      id: 13,
      name: 'Calado',
      category: 'panes',
      price: 2000,
      image: 'imagenes/pan_2.jpg',
      badge: 'Tradicional',
      rating: 4.8,
      description: 'Delicioso calado artesanal crujiente con textura suave y aroma inconfundible. Perfecto para acompañar tus bebidas calientes.',
      ingredients: 'Harina de trigo, queso, mantequilla, azúcar, levadura fresca.'
    },
    {
      id: 14,
      name: 'Lengua',
      category: 'panes',
      price: 2000,
      image: 'imagenes/pan_3.jpg',
      badge: 'Popular',
      rating: 4.7,
      description: 'Tradicional pan lengua dulce y crujiente de masa hojaldrada espolvoreada con azúcar.',
      ingredients: 'Harina de trigo, mantequilla, azúcar, levadura natural.'
    },
    {
      id: 15,
      name: 'Rollo',
      category: 'panes',
      price: 2000,
      image: 'imagenes/pan_4.jpg',
      badge: 'Destacado',
      rating: 4.9,
      description: 'Pan rollo tradicional recién horneado con miga esponjosa y suave.',
      ingredients: 'Harina de trigo, mantequilla, suero de leche, pizca de sal.'
    },
    {
      id: 16,
      name: 'Roscón',
      category: 'panes',
      price: 2000,
      image: 'imagenes/pan_5.jpg',
      badge: 'Crujiente',
      rating: 5.0,
      description: 'Delicioso roscón horneado a la perfección con suave textura dulce.',
      ingredients: 'Harina de trigo seleccionada, mantequilla pura de vaca, leche, azúcar, bocadillo o arequipe.'
    },
    {
      id: 17,
      name: 'Mogolla',
      category: 'panes',
      price: 2000,
      image: 'imagenes/pan_6.jpg',
      badge: 'Especial',
      rating: 4.8,
      description: 'Mogolla artesanal recién horneada con textura esponjosa y sabor tradicional.',
      ingredients: 'Harina integral de trigo, mantequilla, azúcar, levadura.'
    }
  ];

  // Estado de la Aplicación
  let cart = [];
  let activeCategory = 'all';
  let searchQuery = '';
  let currentSort = 'default';
  let activeModalProduct = null;
  let modalQuantity = 1;

  // Elementos DOM
  const productsGrid = document.getElementById('products-grid');
  const searchInput = document.getElementById('search-input');
  const categoryButtons = document.querySelectorAll('.pill-btn');
  const sortSelect = document.getElementById('sort-select');
  const cartTrigger = document.getElementById('cart-trigger');
  const cartBadge = document.getElementById('cart-badge');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartOverlay = document.getElementById('cart-overlay');
  const cartClose = document.getElementById('cart-close');
  const cartBody = document.getElementById('cart-body');
  const cartSubtotal = document.getElementById('cart-subtotal');
  const cartTotal = document.getElementById('cart-total');
  const btnWhatsapp = document.getElementById('btn-whatsapp');
  
  // Modal DOM
  const productModal = document.getElementById('product-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalTag = document.getElementById('modal-tag');
  const modalTitle = document.getElementById('modal-title');
  const modalPrice = document.getElementById('modal-price');
  const modalDesc = document.getElementById('modal-desc');
  const modalIngredients = document.getElementById('modal-ingredients');
  const qtyMinus = document.getElementById('qty-minus');
  const qtyPlus = document.getElementById('qty-plus');
  const qtyDisplay = document.getElementById('qty-display');
  const modalAddCartBtn = document.getElementById('modal-add-cart');

  // Formato de Moneda (COP)
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(amount);
  };

  // Renderizar Productos en el Catálogo
  const renderProducts = () => {
    let filtered = products.filter(p => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    // Ordenamiento
    if (currentSort === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    if (filtered.length === 0) {
      productsGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
          <i class="fa-solid fa-bread-slice" style="font-size: 3rem; margin-bottom: 16px; color: var(--border-light);"></i>
          <h3>No encontramos productos que coincidan</h3>
          <p>Intenta buscando con otra palabra o seleccionando otra categoría.</p>
        </div>
      `;
      return;
    }

    productsGrid.innerHTML = filtered.map(p => `
      <div class="product-card">
        <div class="product-image-wrap">
          <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80'">
          ${p.badge ? `<span class="product-badge ${p.badge === 'Popular' ? 'popular' : ''}">${p.badge}</span>` : ''}
          <button class="quick-view-btn" data-id="${p.id}" title="Vista Rápida">
            <i class="fa-solid fa-eye"></i>
          </button>
        </div>
        <div class="product-info">
          <span class="product-category-tag">${p.category === 'panes' ? 'Pan Fresco' : 'Repostería & Galletas'}</span>
          <h3 class="product-title">${p.name}</h3>
          <p class="product-description">${p.description}</p>
          <div class="product-footer">
            <div class="product-price">${p.price === 0 ? '<span style="font-size:0.85rem;color:var(--text-muted);font-weight:600;">Precio varía según el tamaño</span>' : formatCurrency(p.price)}</div>
            <button class="add-cart-btn" data-id="${p.id}">
              <i class="fa-solid fa-cart-plus"></i> Agregar
            </button>
          </div>
        </div>
      </div>
    `).join('');

    // Adjuntar Listeners a las tarjetas
    document.querySelectorAll('.add-cart-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(btn.getAttribute('data-id'));
        addToCart(id, 1);
      });
    });

    document.querySelectorAll('.quick-view-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(btn.getAttribute('data-id'));
        openModal(id);
      });
    });
  };

  // Abrir Modal de Producto
  const openModal = (id) => {
    const p = products.find(prod => prod.id === id);
    if (!p) return;
    activeModalProduct = p;
    modalQuantity = 1;

    modalImg.src = p.image;
    modalImg.onerror = () => { modalImg.src = 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80'; };
    modalTag.textContent = `${p.category} • ⭐ ${p.rating}`;
    modalTitle.textContent = p.name;
    modalPrice.textContent = p.price === 0 ? 'Precio varía según el tamaño' : formatCurrency(p.price);
    modalDesc.textContent = p.description;
    modalIngredients.innerHTML = `<strong>Ingredientes & Preparación:</strong> ${p.ingredients}`;
    qtyDisplay.textContent = modalQuantity;

    productModal.classList.add('active');
  };

  const closeModal = () => {
    productModal.classList.remove('active');
  };

  // Gestión del Carrito
  const addToCart = (productId, qty = 1) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = cart.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
      cart[existingIndex].quantity += qty;
    } else {
      cart.push({ ...product, quantity: qty });
    }

    updateCartUI();
    showToast(`¡${product.name} añadido al carrito!`);
  };

  const updateCartQuantity = (productId, delta) => {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
      cart = cart.filter(i => i.id !== productId);
    }
    updateCartUI();
  };

  const removeFromCart = (productId) => {
    cart = cart.filter(i => i.id !== productId);
    updateCartUI();
  };

  const updateCartUI = () => {
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartBadge.textContent = totalItems;

    if (cart.length === 0) {
      cartBody.innerHTML = `
        <div class="empty-cart-state">
          <i class="fa-solid fa-basket-shopping"></i>
          <p style="font-weight: 700; margin-bottom: 4px;">Tu carrito está vacío</p>
          <span style="font-size: 0.85rem;">Descubre nuestros exquisitos panes y postres en el catálogo.</span>
        </div>
      `;
      cartSubtotal.textContent = formatCurrency(0);
      cartTotal.textContent = formatCurrency(0);
      return;
    }

    cartBody.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.src='https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&q=80'">
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${formatCurrency(item.price)} c/u</div>
          <div class="quantity-control" style="margin-top: 6px; width: fit-content;">
            <button class="qty-btn cart-qty-minus" data-id="${item.id}">-</button>
            <span class="qty-number">${item.quantity}</span>
            <button class="qty-btn cart-qty-plus" data-id="${item.id}">+</button>
          </div>
        </div>
        <button class="cart-item-remove" data-id="${item.id}" title="Eliminar">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    `).join('');

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    cartSubtotal.textContent = formatCurrency(subtotal);
    cartTotal.textContent = formatCurrency(subtotal);

    // Eventos internos del carrito
    cartBody.querySelectorAll('.cart-qty-minus').forEach(btn => {
      btn.addEventListener('click', () => updateCartQuantity(parseInt(btn.dataset.id), -1));
    });
    cartBody.querySelectorAll('.cart-qty-plus').forEach(btn => {
      btn.addEventListener('click', () => updateCartQuantity(parseInt(btn.dataset.id), 1));
    });
    cartBody.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', () => removeFromCart(parseInt(btn.dataset.id)));
    });
  };

  // Envío a WhatsApp
  const sendWhatsAppOrder = () => {
    if (cart.length === 0) {
      alert('Por favor agrega productos al carrito antes de solicitar el pedido.');
      return;
    }

    const phoneNumber = '573214620314'; // Número de WhatsApp oficial
    let message = `*¡Hola DULCE TENTACION!* 🥐🥖\nDesearía realizar el siguiente pedido desde la página web:\n\n`;

    let total = 0;
    cart.forEach((item, index) => {
      const itemTotal = item.price * item.quantity;
      total += itemTotal;
      message += `${index + 1}. *${item.name}* x${item.quantity} -> ${formatCurrency(itemTotal)}\n`;
    });

    message += `\n*TOTAL A PAGAR:* ${formatCurrency(total)}\n\n`;
    message += `📍 *Método de entrega:* domicilios solo para tiendas\n`;
    message += `Muchas gracias, quedo atento a su confirmación.`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  // Notificación Toast
  const showToast = (message) => {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  };

  // Listeners de Eventos
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      categoryButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      renderProducts();
    });
  });

  sortSelect.addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderProducts();
  });

  // Eventos de Modal
  modalCloseBtn.addEventListener('click', closeModal);
  productModal.addEventListener('click', (e) => {
    if (e.target === productModal) closeModal();
  });

  qtyMinus.addEventListener('click', () => {
    if (modalQuantity > 1) {
      modalQuantity--;
      qtyDisplay.textContent = modalQuantity;
    }
  });

  qtyPlus.addEventListener('click', () => {
    modalQuantity++;
    qtyDisplay.textContent = modalQuantity;
  });

  modalAddCartBtn.addEventListener('click', () => {
    if (activeModalProduct) {
      addToCart(activeModalProduct.id, modalQuantity);
      closeModal();
    }
  });

  // Eventos de Carrito
  const toggleCart = () => {
    cartDrawer.classList.toggle('active');
    cartOverlay.classList.toggle('active');
  };

  cartTrigger.addEventListener('click', toggleCart);
  cartClose.addEventListener('click', toggleCart);
  cartOverlay.addEventListener('click', toggleCart);
  btnWhatsapp.addEventListener('click', sendWhatsAppOrder);

  // Formulario de Opiniones
  const reviewForm = document.getElementById('review-form');
  if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('review-name').value;
      showToast(`¡Gracias ${name}! Tu reseña se ha enviado con éxito.`);
      reviewForm.reset();
    });
  }

  // Menú Desplegable de Pan
  const menuPanBtn = document.getElementById('menu-pan-btn');
  const dropdownPan = document.getElementById('dropdown-pan');

  if (menuPanBtn && dropdownPan) {
    menuPanBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdownPan.classList.toggle('open');
    });

    // Clic en un item del dropdown: filtra por la categoría seleccionada y cierra
    dropdownPan.querySelectorAll('.dropdown-item').forEach(item => {
      item.addEventListener('click', () => {
        const filter = item.getAttribute('data-filter') || 'panes';
        activeCategory = filter;
        categoryButtons.forEach(b => b.classList.remove('active'));
        const targetBtn = document.querySelector(`.pill-btn[data-category="${filter}"]`);
        if (targetBtn) targetBtn.classList.add('active');
        renderProducts();
        dropdownPan.classList.remove('open');
        document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Cierra al hacer clic fuera
    document.addEventListener('click', () => {
      dropdownPan.classList.remove('open');
    });
  }

  // Inicialización
  renderProducts();
  updateCartUI();
});
