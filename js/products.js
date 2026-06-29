// js/products.js

// Stars HTML generate karne ka helper function
function getStarsHTML(rating) {
    const ratingRound = Math.round(rating);
    let starsHTML = "";
    for (let i = 1; i <= 5; i++) {
        if (i <= ratingRound) {
            starsHTML += `<i class="fa-solid fa-star" style="color: #ffb703;"></i>`;
        } else {
            starsHTML += `<i class="fa-regular fa-star" style="color: #ccc;"></i>`;
        }
    }
    return starsHTML;
}

// Grid me products render karne ka main function (Under 20 lines)
function displayProducts(products, container) {
    container.innerHTML = ""; 
    
    products.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("product-card");
        
        card.innerHTML = `
            <div class="img-container">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <span class="category-badge">${product.category}</span>
            <h3 class="product-title">${product.title}</h3>
            <div class="rating-box">
                ${getStarsHTML(product.rating.rate)} <span>(${product.rating.count})</span>
            </div>
            <div class="price-box">$${product.price}</div>
            <button class="add-to-cart-btn">Add to Cart</button>
        `;

        // Card click triggers custom event for UI/Modal handling
        card.addEventListener("click", (e) => {
            if (e.target.classList.contains("add-to-cart-btn")) {
                window.dispatchEvent(new CustomEvent("add-to-cart", { detail: product }));
                return;
            }
            window.dispatchEvent(new CustomEvent("open-modal", { detail: product }));
        });

        container.appendChild(card);
    });
}