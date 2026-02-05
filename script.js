document.addEventListener("DOMContentLoaded", () => {

    // 1️⃣ NAVBAR LOGIC
    const menuIcon = document.querySelector(".menu-icon");
    const menu = document.querySelector(".menu");
    const productLink = document.querySelector(".drop > a");
    const dropItem = document.querySelector(".drop");

    if (menuIcon && menu) {
        menuIcon.addEventListener("click", e => {
            e.stopPropagation();
            menu.classList.toggle("active");
        });
    }

    if (productLink && dropItem) {
        productLink.addEventListener("click", e => {
            if (window.innerWidth <= 1024) {
                e.preventDefault();
                e.stopPropagation();
                dropItem.classList.toggle("open");
            }
        });
    }

    document.addEventListener("click", e => {
        if (menu && menuIcon && !menu.contains(e.target) && !menuIcon.contains(e.target)) {
            menu.classList.remove("active");
        }
    });

    // 2️⃣ PRODUCTS DATA (all pages)
    const productsData = [
        // Mens Collection
        { id: 1, name: "Fastrack Watch", price: 1080, img: "imagelab/watch.jpg", desc: "Fastrack stylish watch for men." },
        { id: 2, name: "Timewear Watch", price: 1100, img: "imagelab/Timewear.jpg", desc: "Timewear classic watch for men." },
        { id: 3, name: "Tissot Classic", price: 1680, img: "imagelab/Tissot.webp", desc: "Tissot Classic elegant watch for men." },
        { id: 4, name: "Balmain Mens Watch", price: 4050, img: "imagelab/balmain.jpg", desc: "Balmain luxury watch for men." },
        { id: 5, name: "Sylvi Men's Watch", price: 4900, img: "imagelab/SylviMen.webp", desc: "Stylish Sylvi watch for men." },
        { id: 6, name: "Luxury Hilfiger Mens Watch", price: 4800, img: "imagelab/hilfiger.webp", desc: "Premium Hilfiger watch for men." },
        { id: 7, name: "Zenith Mens Watch", price: 3900, img: "imagelab/zenith.jpg", desc: "Zenith classic watch for men." },
        { id: 8, name: "French Connection Mens Watch", price: 3500, img: "imagelab/frenchConn.avif", desc: "French Connection men’s watch." },

        // Women's Collection
        { id: 9, name: "Armani Exchange Watch For Women", price: 6800, img: "imagelab/Armani Exchange.avif", desc: "Luxury Armani Exchange watch for women." },
        { id: 10, name: "Luxury Tissot Watch For Women", price: 4750, img: "imagelab/tissotPink.webp", desc: "Premium quality Tissot watch with elegant design." },
        { id: 11, name: "Sylvi Women Watch", price: 1900, img: "imagelab/Sylvi.webp", desc: "Stylish and affordable Sylvi women watch." },
        { id: 12, name: "Rosefield Women Watch", price: 5500, img: "imagelab/Rosefield.webp", desc: "Rosefield classy watch for modern women." },
        { id: 13, name: "Nordstrom Women Watch", price: 2900, img: "imagelab/Nordstrom.webp", desc: "Nordstrom watch perfect for casual and office wear." },
        { id: 14, name: "Millenium Women Watch", price: 2500, img: "imagelab/milleniumG.jpeg", desc: "Affordable Millenium watch for everyday style." },
        { id: 15, name: "Fossil Women Watch", price: 4000, img: "imagelab/fossil.webp", desc: "Fossil brand watch with elegant look." },
        { id: 16, name: "Pink Women Watch", price: 2800, img: "imagelab/canada.jpg", desc: "Simple pink watch for casual wear." },
        { id: 17, name: "Sapphire Watch for Women", price: 3500, img: "imagelab/sapphire.avif", desc: "Sapphire watch with modern and sleek design." },

        // Kids Collection
        { id: 18, name: "Fastrack Kids Watch", price: 1080, img: "imagelab/watch.jpg", desc: "Fastrack watch for kids." },
        { id: 19, name: "Timewear Kids Watch", price: 1100, img: "imagelab/Timewear.jpg", desc: "Timewear watch for kids." },
        { id: 20, name: "Tissot Kids Watch", price: 1680, img: "imagelab/Tissot.webp", desc: "Tissot stylish watch for kids." },
        { id: 21, name: "Sylvi Kids Watch", price: 1900, img: "imagelab/Sylvi.webp", desc: "Sylvi watch for kids." }
    ];

    // 3️⃣ CART LOGIC
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    function addToCart(productId, qty = 1) {
        const product = productsData.find(p => p.id === productId);
        if (!product) return;

        const existing = cart.find(item => item.id === productId);
        if (existing) existing.qty += qty;
        else cart.push({ ...product, qty });

        localStorage.setItem("cart", JSON.stringify(cart));
    }

    // LISTING PAGE LOGIC
    const productsRow = document.querySelector(".products-row");
    if (productsRow) {
        const productCards = document.querySelectorAll(".product-card");
        let productsArray = Array.from(productCards);
        const PRODUCTS_PER_PAGE = 12;

        function getPrice(product) {
            return parseInt(product.querySelector("p").innerText.replace("Rs.", "").trim());
        }

        function showPage(page) {
            const start = (page - 1) * PRODUCTS_PER_PAGE;
            const end = start + PRODUCTS_PER_PAGE;
            productsArray.forEach((p, i) => {
                p.style.display = i >= start && i < end ? "" : "none";
            });
        }

        function setupPagination() {
            const pagination = document.querySelector(".pagination");
            if (!pagination) return;

            const pageCount = Math.ceil(productsArray.length / PRODUCTS_PER_PAGE);
            pagination.innerHTML = "";

            for (let i = 1; i <= pageCount; i++) {
                const btn = document.createElement("button");
                btn.innerText = i;
                btn.onclick = () => {
                    showPage(i);
                    pagination.querySelectorAll("button").forEach(b => b.classList.remove("active"));
                    btn.classList.add("active");
                };
                pagination.appendChild(btn);
            }
            if (pagination.firstChild) pagination.firstChild.classList.add("active");
        }

        // Sorting
        const sortSelect = document.getElementById("sort");
        if (sortSelect) {
            sortSelect.addEventListener("change", () => {
                if (sortSelect.value === "low-high") productsArray.sort((a, b) => getPrice(a) - getPrice(b));
                else if (sortSelect.value === "high-low") productsArray.sort((a, b) => getPrice(b) - getPrice(a));

                productsRow.innerHTML = "";
                productsArray.forEach(p => productsRow.appendChild(p));
                showPage(1);
                setupPagination();
                attachBuyNowButtons();
            });
        }

        showPage(1);
        setupPagination();
    }

    // ATTACH BUY NOW BUTTONS (listing + detail)
    function attachBuyNowButtons() {
        document.querySelectorAll(".buy-now").forEach(btn => {
            btn.addEventListener("click", () => {
                const productId = parseInt(btn.dataset.id);
                addToCart(productId);
                window.location.href = "cart.html";
            });
        });
    }

    attachBuyNowButtons();

    // PRODUCT DETAIL PAGE
    const productNameEl = document.getElementById("productName");
    const productPriceEl = document.getElementById("productPrice");
    const productImgEl = document.getElementById("productImg");
    const productDescEl = document.getElementById("productDesc");
    const qtyInput = document.getElementById("qty");
    const incBtn = document.getElementById("increase");
    const decBtn = document.getElementById("decrease");
    const addToCartBtn = document.getElementById("addToCartBtn");

    if (productNameEl && productPriceEl && productImgEl && productDescEl) {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = parseInt(urlParams.get("id"));
        const product = productsData.find(p => p.id === productId);

        if (product) {
            productNameEl.innerText = product.name;
            productPriceEl.innerText = "Rs. " + product.price;
            productImgEl.src = product.img;
            productDescEl.innerText = product.desc;
        } else {
            document.body.innerHTML = "<h2 style='text-align:center;margin-top:100px;'>Product not found!</h2>";
        }

        if (qtyInput && incBtn && decBtn) {
            incBtn.addEventListener("click", () => qtyInput.value = parseInt(qtyInput.value) + 1);
            decBtn.addEventListener("click", () => {
                if (parseInt(qtyInput.value) > 1) qtyInput.value = parseInt(qtyInput.value) - 1;
            });
        }

        if (addToCartBtn) {
            addToCartBtn.addEventListener("click", () => {
                const qty = qtyInput ? parseInt(qtyInput.value) : 1;
                addToCart(productId, qty);
                window.location.href = "cart.html";
            });
        }
    }

    // CART PAGE
    const cartTable = document.getElementById("cartTable");
    const grandTotalEl = document.getElementById("grandTotal");

    if (cartTable && grandTotalEl) {
        function updateCartTable() {
            const tbody = cartTable.querySelector("tbody");
            tbody.innerHTML = "";
            let grandTotal = 0;

            cart.forEach((item, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${item.name}</td>
                    <td>Rs. ${item.price}</td>
                    <td>
                        <button class="dec" data-index="${index}">-</button>
                        ${item.qty}
                        <button class="inc" data-index="${index}">+</button>
                    </td>
                    <td>Rs. ${item.price * item.qty}</td>
                    <td><button class="remove" data-index="${index}">X</button></td>
                `;
                tbody.appendChild(row);
                grandTotal += item.price * item.qty;
            });

            grandTotalEl.innerText = "Grand Total: Rs. " + grandTotal;

            // Attach buttons
            tbody.querySelectorAll(".inc").forEach(btn => {
                btn.addEventListener("click", () => {
                    const i = btn.dataset.index;
                    cart[i].qty += 1;
                    localStorage.setItem("cart", JSON.stringify(cart));
                    updateCartTable();
                });
            });
            tbody.querySelectorAll(".dec").forEach(btn => {
                btn.addEventListener("click", () => {
                    const i = btn.dataset.index;
                    if (cart[i].qty > 1) cart[i].qty -= 1;
                    localStorage.setItem("cart", JSON.stringify(cart));
                    updateCartTable();
                });
            });
            tbody.querySelectorAll(".remove").forEach(btn => {
                btn.addEventListener("click", () => {
                    const i = btn.dataset.index;
                    cart.splice(i, 1);
                    localStorage.setItem("cart", JSON.stringify(cart));
                    updateCartTable();
                });
            });
        }

        updateCartTable();
    }

    // 4️⃣ ACCOUNT PAGE
    const loginForm = document.getElementById("loginForm");
    const regForm = document.getElementById("regForm");
    const indicator = document.getElementById("indicator");
    const loginBtn = document.getElementById("loginBtn");
    const registerBtn = document.getElementById("registerBtn");

    if (loginForm && regForm && indicator && loginBtn && registerBtn) {
        registerBtn.addEventListener("click", () => {
            regForm.style.left = "0";
            loginForm.style.left = "-300px";
            indicator.style.transform = "translateX(100px)";
        });

        loginBtn.addEventListener("click", () => {
            regForm.style.left = "300px";
            loginForm.style.left = "0";
            indicator.style.transform = "translateX(0px)";
        });
    }
});
