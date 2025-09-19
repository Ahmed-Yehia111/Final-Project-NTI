function renderProducts(selector, filterFn, swiperClass, nextBtn, prevBtn) {
  fetch('products.json')
    .then(res => res.json())
    .then(data => {
      let cart = JSON.parse(localStorage.getItem('cart')) || [];
      const container = document.getElementById(selector);

      function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
      }

      function updateUI() {
        container.querySelectorAll(".btn_add_cart").forEach(btn => {
          const id = parseInt(btn.getAttribute("data-id"));
          const isInCart = cart.some(item => item.id === id);
          btn.classList.toggle("active", isInCart);
          btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> ${isInCart ? 'Item in cart' : 'add to cart'}`;
        });
      }

      data.forEach(product => {
        if (filterFn(product)) {
          const isInCart = cart.some(item => item.id === product.id);
          const discount = product.old_price
            ? `<span class="sale_present">-${Math.floor((product.old_price - product.price) / product.old_price * 100)}%</span>`
            : "";

          container.innerHTML += `
            <div class="swiper-slide product">
              ${discount}
              <div class="img_product">
                <a href="#"><img src="${product.img}" alt=""></a>
              </div>
              <div class="stars">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
              </div>
              <p class="name_product"><a href="#">${product.name}</a></p>
              <div class="price">
                <p><span>$${product.price}</span></p>
                ${product.old_price ? `<p class="old_price">$${product.old_price}</p>` : ""}
              </div>
              <div class="icons">
                <span class="btn_add_cart ${isInCart ? 'active' : ''}" data-id="${product.id}">
                  <i class="fa-solid fa-cart-shopping"></i> ${isInCart ? 'Item in cart' : 'add to cart'}
                </span>
                <span class="removeBtn" data-id="${product.id}" title="Remove from cart">
                  <i class="fa fa-trash"></i>
                </span>
              </div>
            </div>
          `;
        }
      });

      container.addEventListener("click", (e) => {
        if (e.target.closest(".btn_add_cart")) {
          const id = parseInt(e.target.closest(".btn_add_cart").getAttribute("data-id"));
          const product = data.find(p => p.id === id);
          const exists = cart.some(item => item.id === id);

          if (!exists) {
            cart.push({ ...product, qty: 1 });
            saveCart();
            updateUI();
           
          }
        }

        // Remove from cart
        if (e.target.closest(".removeBtn")) {
          const id = parseInt(e.target.closest(".removeBtn").getAttribute("data-id"));
          Swal.fire({
            title: 'Are you sure?',
            text: "Do you really want to remove this item?",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, remove it!',
            cancelButtonText: 'Cancel'
          }).then((result) => {
            if (result.isConfirmed) {
              cart = cart.filter(item => item.id !== id);
              saveCart();
              updateUI();
              Swal.fire(
                'Removed!',
                'The item has been removed from your cart.',
                'success'
              )
            }
          });
        }
      });

      // تشغيل الـ swiper
      new Swiper(swiperClass, {
        slidesPerView: 4,
        spaceBetween: 20,
        navigation: { nextEl: nextBtn, prevEl: prevBtn },
        loop: true,
      });

      updateUI();
    });
}
renderProducts("swiper_items_sale", p => p.old_price, ".hotDealsSwiper", ".swiper-button-next", ".swiper-button-prev");

renderProducts("swiper_items_elec", p => p.catetory === "electronics", ".electronicsSwiper", ".electronics-next", ".electronics-prev");

renderProducts("swiper_items_mobiles", p => p.catetory === "mobiles", ".mobilesSwiper", ".mobiles-next", ".mobiles-prev");

renderProducts("swiper_items_appliances", p => p.catetory === "appliances", ".appliancesSwiper", ".appliances-next", ".appliances-prev");
