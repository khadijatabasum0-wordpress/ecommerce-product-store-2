// app.js - Main Controller Engine

const appState = {
    allProducts: [],
    displayedProducts: [],
    activeCategory: "all",
    searchText: "",
    sortValue: "default"
};

document.addEventListener("DOMContentLoaded", async () => {
    const gridContainer = document.getElementById("products-grid");
    const categoriesContainer = document.getElementById("categories-container");
    const searchInput = document.getElementById("search-input");
    const sortSelect = document.getElementById("sort-select");
    const clearBtn = document.getElementById("clear-all-btn");
    const loadingState = document.getElementById("loading-state");
    const errorState = document.getElementById("error-state");
    const productCountText = document.getElementById("product-count");

    const modalElements = {
        modal: document.getElementById("modal-overlay"),
        img: document.getElementById("modal-img"),
        title: document.getElementById("modal-title"),
        category: document.getElementById("modal-category"),
        description: document.getElementById("modal-description"),
        price: document.getElementById("modal-price"),
        rating: document.getElementById("modal-rating")
    };

    try {
        appState.allProducts = await fetchProductsFromAPI();
        appState.displayedProducts = [...appState.allProducts];

        generateCategoryButtons(appState.allProducts, categoriesContainer, appState.activeCategory, handleCategoryChange);
        
        // Products render aur count text dynamic update
        displayProducts(appState.displayedProducts, gridContainer);
        if (productCountText) {
            productCountText.textContent = `Showing ${appState.displayedProducts.length} products`;
        }

        if (loadingState) loadingState.classList.add("hidden");

    } catch (err) {
        console.error("Initialization Failed:", err);
        if (loadingState) loadingState.classList.add("hidden");
        if (errorState) errorState.classList.remove("hidden");
        if (productCountText) productCountText.textContent = "Error loading products";
    }

    // Interactive updates filter engine ka helper function
    function updateStoreLayout() {
        appState.displayedProducts = filterAndSortProductsEngine(appState.allProducts, appState);
        displayProducts(appState.displayedProducts, gridContainer);
        
        // Filter hone ke baad bhi numbers automatic badal jayenge
        if (productCountText) {
            productCountText.textContent = `Showing ${appState.displayedProducts.length} products`;
        }
    }

    function handleCategoryChange(selectedCat) {
        appState.activeCategory = selectedCat;
        generateCategoryButtons(appState.allProducts, categoriesContainer, appState.activeCategory, handleCategoryChange);
        updateStoreLayout();
    }

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            appState.searchText = e.target.value.toLowerCase().trim();
            updateStoreLayout();
        });
    }

    if (sortSelect) {
        sortSelect.addEventListener("change", (e) => {
            appState.sortValue = e.target.value;
            updateStoreLayout();
        });
    }

    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            if (searchInput) searchInput.value = "";
            if (sortSelect) sortSelect.value = "default";
            appState.searchText = "";
            appState.sortValue = "default";
            appState.activeCategory = "all";
            generateCategoryButtons(appState.allProducts, categoriesContainer, appState.activeCategory, handleCategoryChange);
            updateStoreLayout();
        });
    }

    window.addEventListener("open-modal", (e) => {
        populateAndShowModal(e.detail, modalElements);
    });

    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn && modalElements.modal) {
        closeBtn.addEventListener("click", () => hideProductModal(modalElements.modal));
        
        window.addEventListener("click", (e) => {
            if (e.target === modalElements.modal) hideProductModal(modalElements.modal);
        });
        
        window.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && !modalElements.modal.classList.contains("hidden")) {
                hideProductModal(modalElements.modal);
            }
        });
    }
});