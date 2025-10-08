// Dữ liệu sản phẩm mẫu
const products = [
  { id: 1, name: "Áo Thun", price: 150000, icon: "👕" },
  { id: 2, name: "Quần Jean", price: 350000, icon: "👖" },
  { id: 3, name: "Giày Thể Thao", price: 500000, icon: "👟" },
  { id: 4, name: "Mũ Lưỡi Trai", price: 120000, icon: "🧢" },
  { id: 5, name: "Túi Xách", price: 280000, icon: "👜" },
  { id: 6, name: "Đồng Hồ", price: 800000, icon: "⌚" },
];

let cart = [];

// Hiển thị sản phẩm
function displayProducts() {
  const productsGrid = document.getElementById("productsGrid");
  productsGrid.innerHTML = products
    .map(
      (product) => `
        <div class="product-card">
            <div class="product-image">${product.icon}</div>
            <div class="product-name">${product.name}</div>
            <div class="product-price">${formatPrice(product.price)}</div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                Thêm vào giỏ
            </button>
        </div>
    `
    )
    .join("");
}

// Thêm sản phẩm vào giỏ hàng
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
  showNotification(`Đã thêm ${product.name} vào giỏ hàng!`);
}

// Cập nhật giỏ hàng
function updateCart() {
  const cartItems = document.getElementById("cartItems");

  if (cart.length === 0) {
    cartItems.innerHTML = '<div class="empty-cart">Giỏ hàng trống</div>';
  } else {
    cartItems.innerHTML = cart
      .map(
        (item) => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.icon} ${item.name}</div>
                    <div class="cart-item-price">${formatPrice(item.price)} x ${
          item.quantity
        }</div>
                </div>
                <div class="cart-item-controls">
                    <button class="quantity-btn" onclick="decreaseQuantity(${
                      item.id
                    })">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="increaseQuantity(${
                      item.id
                    })">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${
                      item.id
                    })">Xóa</button>
                </div>
            </div>
        `
      )
      .join("");
  }

  updateSummary();
}

// Tăng số lượng
function increaseQuantity(productId) {
  const item = cart.find((item) => item.id === productId);
  if (item) {
    item.quantity++;
    updateCart();
  }
}

// Giảm số lượng
function decreaseQuantity(productId) {
  const item = cart.find((item) => item.id === productId);
  if (item && item.quantity > 1) {
    item.quantity--;
    updateCart();
  }
}

// Xóa sản phẩm khỏi giỏ hàng
function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCart();
  showNotification("Đã xóa sản phẩm khỏi giỏ hàng!");
}

// Cập nhật tổng kết
function updateSummary() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  document.getElementById("totalItems").textContent = totalItems;
  document.getElementById("totalPrice").textContent = formatPrice(totalPrice);
}

// Format giá tiền
function formatPrice(price) {
  return price.toLocaleString("vi-VN") + "đ";
}

// Hiển thị thông báo
function showNotification(message) {
  const notification = document.getElementById("notification");
  notification.textContent = message;
  notification.classList.add("show");

  setTimeout(() => {
    notification.classList.remove("show");
  }, 2000);
}

// Thanh toán
function checkout() {
  if (cart.length === 0) {
    alert("Giỏ hàng trống! Vui lòng thêm sản phẩm.");
    return;
  }

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  alert(
    `Thanh toán thành công!\nTổng tiền: ${formatPrice(
      totalPrice
    )}\nCảm ơn bạn đã mua hàng!`
  );

  cart = [];
  updateCart();
}

// Khởi tạo
displayProducts();
updateCart();
