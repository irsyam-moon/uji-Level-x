const CART_KEY = "project_market_keranjang";
let cartItems = loadCartItems();
let products = [];

function loadCartItems() {
  const saved = localStorage.getItem(CART_KEY);
  return saved ? JSON.parse(saved) : [];
}

function saveCartItems() {
  localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
}

function formatPrice(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 2,
  }).format(value);
}

function findCartItem(productId) {
  return cartItems.find((item) => item.id === Number(productId));
}

function addToCart(productId) {
  const id = Number(productId);
  const item = findCartItem(id);
  if (item) {
    item.quantity += 1;
  } else {
    cartItems.push({ id, quantity: 1, selected: true });
  }
  saveCartItems();
  alert("Barang berhasil ditambahkan ke keranjang.");
}

window.keranjang = addToCart;

function updateQuantity(productId, amount) {
  const item = findCartItem(productId);
  if (!item) return;
  item.quantity = Math.max(1, item.quantity + amount);
  saveCartItems();
  renderCart();
}

function removeItem(productId) {
  cartItems = cartItems.filter((item) => item.id !== Number(productId));
  saveCartItems();
  renderCart();
}

function toggleSelected(productId, checked) {
  const item = findCartItem(productId);
  if (!item) return;
  item.selected = checked;
  saveCartItems();
  renderCart();
}

function toggleSelectAll(checked) {
  cartItems = cartItems.map((item) => ({ ...item, selected: checked }));
  saveCartItems();
  renderCart();
}

function handleCheckout() {
  const selectedItems = cartItems.filter((item) => item.selected);
  if (selectedItems.length === 0) {
    alert("Pilih dulu barang yang ingin dibayar.");
    return;
  }
  const total = selectedItems.reduce((sum, item) => {
    const product = products.find((product) => product.id === item.id);
    return sum + (product ? Number(product.price) * item.quantity : 0);
  }, 0);
  const confirmText = `Checkout ${selectedItems.length} barang dengan total ${formatPrice(total)}?`;
  if (confirm(confirmText)) {
    cartItems = cartItems.filter((item) => !item.selected);
    saveCartItems();
    renderCart();
    alert("Checkout berhasil. Terima kasih!");
  }
}

function clearCart() {
  if (!confirm("Yakin hapus semua barang di keranjang?")) {
    return;
  }
  cartItems = [];
  saveCartItems();
  renderCart();
}

function renderCart() {
  const cartList = document.getElementById("cart-list");
  const selectedCount = document.getElementById("selected-count");
  const totalPrice = document.getElementById("total-price");
  const selectAll = document.getElementById("select-all");
  if (!cartList || !selectedCount || !totalPrice || !selectAll) return;

  if (cartItems.length === 0) {
    cartList.innerHTML = `
      <div class="rounded-lg border border-slate-200 bg-slate-50 p-8 text-center text-slate-700">
        <p class="text-lg font-semibold">Keranjang kosong</p>
        <p class="mt-2 text-sm">Silakan tambahkan barang ke keranjang</p>
      </div>
    `;
    selectedCount.textContent = "0";
    totalPrice.textContent = formatPrice(0);
    selectAll.checked = false;
    return;
  }

  cartList.innerHTML = cartItems
    .map((item) => {
      const product = products.find((product) => product.id === item.id);
      const itemPrice = product ? Number(product.price) * item.quantity : 0;
      return `
        <div class="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div class="flex items-center gap-3">
              <input
                type="checkbox"
                ${item.selected ? "checked" : ""}
                onchange="toggleSelected(${item.id}, this.checked)"
                class="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
              />
              <img src="${product ? product.image : "/asset/image.png"}" alt="${product ? product.name : "Produk"}" class="h-16 w-16 rounded-2xl object-cover border border-slate-200" />
              <div>
                <p class="font-semibold text-slate-900">${product ? product.name : "Produk tidak ditemukan"}</p>
                <p class="text-sm text-slate-500">Harga : ${product ? formatPrice(Number(product.price)) : "-"}</p>
              </div> <br>
            </div>
            
          </div>
          <div class="mt-4 flex flex-wrap items-center gap-3">
            <button onclick="updateQuantity(${item.id}, -1)" class="rounded-full bg-slate-200 px-3 py-1 text-sm font-semibold text-slate-900">-</button>
            <span class="min-w-[2rem] text-center text-sm font-semibold">${item.quantity}</span>
            <button onclick="updateQuantity(${item.id}, 1)" class="rounded-full bg-slate-200 px-3 py-1 text-sm font-semibold text-slate-900">+</button>
            <button onclick="removeItem(${item.id})" class="rounded-full bg-slate-700 px-3 py-1 text-sm font-semibold text-white hover:bg-slate-600">Hapus</button>
          </div>
        </div>
      `;
    })
    .join("");

  const checkedItems = cartItems.filter((item) => item.selected);
  const total = checkedItems.reduce((sum, item) => {
    const product = products.find((product) => product.id === item.id);
    return sum + (product ? Number(product.price) * item.quantity : 0);
  }, 0);

  selectedCount.textContent = checkedItems.length;
  totalPrice.textContent = formatPrice(total);
  selectAll.checked = cartItems.every((item) => item.selected);
}

function initKeranjang() {
  const selectAll = document.getElementById("select-all");
  const checkoutButton = document.getElementById("checkout-button");

  fetch("/script/item.json")
    .then((response) => response.json())
    .then((data) => {
      products = data;
      renderCart();
    })
    .catch(() => {
      products = [];
      renderCart();
    });

  if (selectAll) {
    selectAll.addEventListener("change", (event) =>
      toggleSelectAll(event.target.checked),
    );
  }
  if (checkoutButton) {
    checkoutButton.addEventListener("click", handleCheckout);
  }
  const clearButton = document.getElementById("clear-button");
  if (clearButton) {
    clearButton.addEventListener("click", clearCart);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initKeranjang);
} else {
  initKeranjang();
}
