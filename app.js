const API_URL = "https://fakestoreapi.com/products";
const productsGrid = document.getElementById("products-grid");
const productCount = document.getElementById("product-count");
const errorContainer = document.getElementById("error-container");
const retryBtn = document.getElementById("retry-btn");

// Section B Controls
const searchInput = document.getElementById("search-input");
const categoryFilters = document.getElementById("category-filters");
const sortSelect = document.getElementById("sort-select");
const clearFiltersBtn = document.getElementById("clear-filters-btn");
const noProductsContainer = document.getElementById("no-products-container");

// State Global Variables
let allProducts = [];      
let activeCategory = "all"; 

// 1. Loading Skeletons
function renderSkeletons() {
    productsGrid.innerHTML = ""; 
    noProductsContainer.classList.add("hidden");
    errorContainer.classList.add("hidden");
    for (let i = 0; i < 6; i++) {
        productsGrid.innerHTML += `
            <div class="skeleton-card">
                <div class="skeleton-img"></div>
                <div class="skeleton-text title"></div>
                <div class="skeleton-text subtitle"></div>
                <div class="skeleton-text price"></div>
                <div class="skeleton-text btn"></div>
            </div>
        `;
    }
}

// 2. Dynamic Categories Generator (Requirement 8)
function generateCategoryButtons(products) {
    const categories = ["all", ...new Set(products.map(p => p.category))];
    categoryFilters.innerHTML = ""; 
    
    categories.forEach(category => {
        const button = document.createElement("button");
        button.classList.add("filter-btn");
        if (category === activeCategory) button.classList.add("active");
        button.textContent = category;
        
        button.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");
            activeCategory = category;
            filterAndSortProducts(); 
        });
        categoryFilters.appendChild(button);
    });
}

// 3. Main Filter, Search & Sort Engine (Requirement 7, 9, 10, 12)
function filterAndSortProducts() {
    let filtered = [...allProducts];

    // Filter A: Category Filter
    if (activeCategory !== "all") {
        filtered = filtered.filter(p => p.category === activeCategory);
    }

    // Filter B: Search Bar Input (Case-insensitive)
    const searchText = searchInput.value.toLowerCase().trim();
    if (searchText !== "") {
        filtered = filtered.filter(p => p.title.toLowerCase().includes(searchText));
    }

    // Filter C: Sorting Dropdown
    const sortValue = sortSelect.value;
    if (sortValue === "price-low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortValue === "price-high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortValue === "rating-best") {
        filtered.sort((a, b) => b.rating.rate - a.rating.rate);
    } else if (sortValue === "name-az") {
        filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    // Counter Text
    productCount.textContent = `Showing ${filtered.length} products`;

    // Screen View Toggle (Requirement 12)
    if (filtered.length === 0) {
        productsGrid.innerHTML = "";
        noProductsContainer.classList.remove("hidden");
    } else {
        noProductsContainer.classList.add("hidden");
        displayProducts(filtered);
    }
}

// 4. Render Dynamic Product Cards (Section A Layout)
function displayProducts(products) {
    productsGrid.innerHTML = ""; 
    
    products.forEach(product => {
        const ratingRound = Math.round(product.rating.rate);
        let starsHTML = "";
        for (let i = 1; i <= 5; i++) {
            if (i <= ratingRound) {
                starsHTML += `<i class="fa-solid fa-star" style="color: #ffb703;"></i>`;
            } else {
                starsHTML += `<i class="fa-regular fa-star" style="color: #ccc;"></i>`;
            }
        }

        productsGrid.innerHTML += `
            <div class="product-card">
                <div class="img-container">
                    <img src="${product.image}" alt="${product.title}">
                </div>
                <span class="category-badge">${product.category}</span>
                <h3 class="product-title">${product.title}</h3>
                <div class="rating-box">
                    ${starsHTML} <span>(${product.rating.count})</span>
                </div>
                <div class="price-box">$${product.price}</div>
                <button class="add-to-cart-btn">Add to Cart</button>
            </div>
        `;
    });
}

// 5. Async Data Fetching
async function fetchProducts() {
    try {
        errorContainer.classList.add("hidden");
        noProductsContainer.classList.add("hidden");
        renderSkeletons();
        
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Fetch error");
        
        allProducts = await response.json();
        
        // Generate automatic filters and display data
        generateCategoryButtons(allProducts);
        filterAndSortProducts();
        
    } catch (error) {
        console.error(error);
        productsGrid.innerHTML = ""; 
        productCount.textContent = "Error loading products.";
        errorContainer.classList.remove("hidden");
    }
}

// 6. Reset Filters Button (Requirement 11)
function clearAllFilters() {
    searchInput.value = "";
    sortSelect.value = "default";
    activeCategory = "all";
    generateCategoryButtons(allProducts);
    filterAndSortProducts();
}

// 7. Event Listeners for Live Interaction
searchInput.addEventListener("input", filterAndSortProducts);
sortSelect.addEventListener("change", filterAndSortProducts);
clearFiltersBtn.addEventListener("click", clearAllFilters);

window.addEventListener("DOMContentLoaded", fetchProducts);
retryBtn.addEventListener("click", fetchProducts);