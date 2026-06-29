// js/ui.js

// 1. Function to Display Products in Grid
function displayProducts(productsList, container) {
    container.innerHTML = "";
    
    productsList.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        
        // Stars generator helper inside string template
        const ratingStars = "★".repeat(Math.round(product.rating.rate)) + "☆".repeat(5 - Math.round(product.rating.rate));
        
        card.innerHTML = `
            <div class="img-container">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <span class="category-badge">${product.category}</span>
            <h3 class="product-title">${product.title}</h3>
            <div class="rating-box">
                <span class="stars" style="color: #f59e0b;">${ratingStars}</span>
                <span>(${product.rating.count})</span>
            </div>
            <div class="price-box">$${product.price.toFixed(2)}</div>
            <button class="add-to-cart-btn-grid" data-id="${product.id}">Add to Cart</button>
        `;
        
        // pure card par click binding (except add to cart button) Section C rule key mutabiq
        card.addEventListener("click", (e) => {
            if (!e.target.classList.contains("add-to-cart-btn-grid")) {
                const customEvent = new CustomEvent("open-modal", { detail: product });
                window.dispatchEvent(customEvent);
            } else {
                const customEvent = new CustomEvent("add-to-cart", { detail: product });
                window.dispatchEvent(customEvent);
            }
        });
        
        container.appendChild(card);
    });
}

// 2. Section C Rule: Populate and Show Modal
function populateAndShowModal(product, elements) {
    elements.img.src = product.image;
    elements.img.alt = product.title;
    elements.category.textContent = product.category;
    elements.title.textContent = product.title;
    elements.description.textContent = product.description;
    elements.price.textContent = `$${product.price.toFixed(2)}`;
    
    const stars = "★".repeat(Math.round(product.rating.rate)) + "☆".repeat(5 - Math.round(product.rating.rate));
    elements.rating.innerHTML = `<span style="color: #f59e0b;">${stars}</span> <span>${product.rating.rate} · (${product.rating.count} reviews)</span>`;
    
    // Reset quantity input fields to default 1
    document.getElementById("quantity-input").value = 1;
    
    // Show modal overlay screen
    elements.modal.classList.remove("hidden");
}

// 3. Close Modal Handler helper
function hideProductModal(modalElement) {
    modalElement.classList.add("hidden");
}

// Category Navigation active state toggler buttons rendering
function generateCategoryButtons(products, container, activeCategory, callbackFn) {
    const categories = ["all", ...new Set(products.map(p => p.category))];
    container.innerHTML = "";
    
    categories.forEach(cat => {
        const btn = document.createElement("button");
        btn.className = `filter-btn ${cat === activeCategory ? "active" : ""}`;
        btn.textContent = cat;
        btn.addEventListener("click", () => callbackFn(cat));
        container.appendChild(btn);
    });
}