  // Marcar que la pestaña está activa
 sessionStorage.setItem('active', 'true');

const cartButton = document.getElementById('cart-button');
const cartCount = document.getElementById('cart-count');
const cartItemsContainer = document.getElementById('cart-items');
const cartFloating = document.getElementById('cart-floating');
const cartTotal = document.getElementById('cart-total');
const clearCartButton = document.getElementById('clear-cart');

let cart = JSON.parse(localStorage.getItem('carrito')) || [];

function updateCartUI() {
  cartItemsContainer.innerHTML = '';

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p>El carrito está vacío.</p>';
    cartTotal.textContent = '';
    cartCount.textContent = 0;
    localStorage.removeItem('carrito'); // Limpia si está vacío
    return;
  }

  let total = 0;
  let count = 0;

  cart.forEach((item, index) => {
    const subtotal = item.precio * item.cantidad;

    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <span style="font-weight:bold;">${item.nombre} (${item.talla})</span>
      <span>Cantidad: ${item.cantidad} &nbsp;&nbsp; Precio: $${subtotal.toLocaleString('es-CO')}</span>
      <span class="remove" data-index="${index}">❌</span>
    `;
    cartItemsContainer.appendChild(div);

    total += subtotal;
    count += item.cantidad;
  });

  cartCount.textContent = count;
  cartTotal.textContent = `Total: $${total.toLocaleString('es-CO')}`;

  localStorage.setItem('carrito', JSON.stringify(cart));
}


  document.body.addEventListener('click', function (e) {
    // Aumentar / Disminuir cantidad
    if (e.target.classList.contains('qty-plus') || e.target.classList.contains('qty-minus')) {
      const input = e.target.closest('.quantity-wrapper').querySelector('.qty-input');
      let value = parseInt(input.value);
      value = isNaN(value) ? 1 : value;

      if (e.target.classList.contains('qty-plus')) {
        value++;
      } else if (e.target.classList.contains('qty-minus') && value > 1) {
        value--;
      }

      input.value = value;
    }

    // Selección de talla
    if (e.target.classList.contains('talla-btn')) {
      const container = e.target.closest('.tallas-selector');
      container.querySelectorAll('.talla-btn').forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');
      container.querySelector('.talla-select').value = e.target.getAttribute('data-talla');
    }

    // Agregar al carrito
    if (e.target.classList.contains('add-to-cart')) {
      const card = e.target.closest('.card') || e.target.closest('.product-details');
      const nombre = e.target.getAttribute('data-nombre');
      const precio = parseFloat(e.target.getAttribute('data-precio'));
      const talla = card.querySelector('.talla-select')?.value || '';
      const cantidad = parseInt(card.querySelector('.qty-input')?.value || '1');

      if (!talla) {
        alert('Por favor selecciona una talla.');
        return;
      }

      const existing = cart.find(item => item.nombre === nombre && item.talla === talla);
      if (existing) {
        existing.cantidad += cantidad;
      } else {
        cart.push({ nombre, precio, talla, cantidad });
      }

      updateCartUI();
    }

    // Eliminar producto
    if (e.target.classList.contains('remove')) {
      const index = e.target.getAttribute('data-index');
      cart.splice(index, 1);
      updateCartUI();
    }

    // Mostrar / Ocultar carrito
    if (e.target.id === 'cart-button' || e.target.closest('#cart-button')) {
      cartFloating.style.display = cartFloating.style.display === 'none' ? 'block' : 'none';
    }
  });

  // Vaciar carrito
  clearCartButton.addEventListener('click', () => {
    cart = [];
    updateCartUI();
  });

  window.addEventListener('beforeunload', function (e) {
  // Si NO hay sessionStorage activo (es decir, la pestaña se cerró)
  if (!sessionStorage.getItem('active')) {
      localStorage.removeItem('carrito'); // Borra el carrito
  }

  // Limpia la marca de sesión al salir
  sessionStorage.removeItem('active');
  });


  // Iniciar vacío
  updateCartUI();