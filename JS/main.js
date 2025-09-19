


document.querySelectorAll("nav ul li[data-link]").forEach(item => {
  item.addEventListener("click", () => {
    const targetPage = item.getAttribute("data-link");
    if (targetPage) {
      window.location.href = targetPage;
    }
  });
});

const logoutBtn = document.getElementById("logout");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedUser");
    window.location.href = "index.html";
  });
}

const menuBtn = document.querySelector(".list-logo");
const navMenu = document.querySelector("nav ul");

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
}


var swiper = new Swiper(".mySwiper", {
      pagination: {
        el: ".swiper-pagination",
      },
    });




    document.addEventListener("DOMContentLoaded", () => {
  const cart = JSON.parse(localStorage.getItem("cart")) || []

  function addToCart(product) {
    const existing = cart.find(item => item.id === product.id)
    if (existing) {
      existing.qty += 1
    } else {
      cart.push({...product, qty: 1})
    }
    localStorage.setItem("cart", JSON.stringify(cart))
  }

  document.body.addEventListener("click", (e) => {
    if (e.target.closest(".btn_add_cart") && !e.target.closest(".btn_add_cart").classList.contains("active")) {
      const btn = e.target.closest(".btn_add_cart")
      const id = parseInt(btn.getAttribute("data-id"))
      fetch("products.json")
        .then(res => res.json())
        .then(products => {
          const product = products.find(p => p.id === id)
          if (product) {
            addToCart(product)
            btn.classList.add("active")
            btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Item in cart`
          }
        })
    }
  })
})




    
