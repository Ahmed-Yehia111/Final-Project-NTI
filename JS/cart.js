document.addEventListener("DOMContentLoaded", () => {
  const cartTable = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const checkoutBtn = document.getElementById("checkoutBtn");

  // لو العناصر مش موجودة (صفحة تانية غير cart.html) نخرج من السكريبت
  if (!cartTable || !cartTotal) return;

  function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartTable.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
      cartTable.innerHTML = `<tr><td colspan="6">Your cart is empty.</td></tr>`;
      cartTotal.textContent = "$0";
      return;
    }

    cart.forEach((item, index) => {
      let itemTotal = item.price * item.qty;
      total += itemTotal;

      const row = `
        <tr>
          <td><img src="${item.img}" alt="${item.name}" width="60"></td>
          <td>${item.name}</td>
          <td>$${item.price}</td>
          <td>
            <input type="number" value="${item.qty}" min="1" data-index="${index}" class="qtyInput">
          </td>
          <td>$${itemTotal.toFixed(2)}</td>
          <td><button class="removeBtn" data-index="${index}"><i class="fa fa-trash"></i></button></td>
        </tr>
      `;
      cartTable.insertAdjacentHTML("beforeend", row);
    });

    cartTotal.textContent = `$${total.toFixed(2)}`;
  }

  cartTable.addEventListener("input", (e) => {
    if (e.target.classList.contains("qtyInput")) {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      const index = e.target.getAttribute("data-index");
      cart[index].qty = Math.max(1, parseInt(e.target.value) || 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      loadCart();
    }
  });

  cartTable.addEventListener("click", (e) => {
    if (e.target.closest(".removeBtn")) {
      const index = e.target.closest(".removeBtn").getAttribute("data-index");
      Swal.fire({
        title: 'Are you sure?',
        text: "Do you really want to remove this item from your cart?",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, remove it!',
        cancelButtonText: 'Cancel'
      }).then((result) => {
        if (result.isConfirmed) {
          let cart = JSON.parse(localStorage.getItem("cart")) || [];
          cart.splice(index, 1);
          localStorage.setItem("cart", JSON.stringify(cart));
          loadCart();
          Swal.fire(
            'Removed!',
            'The item has been removed from your cart.',
            'success'
          )
        }
      });
    }
  });

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      Swal.fire({
        icon: "success",
        title: "Checkout Successful",
        text: "Thank you for shopping with Shoppy Store!",
        confirmButtonColor: "#4f46e5"
      });
      localStorage.removeItem("cart");
      loadCart();
    });
  }

  loadCart();
});
