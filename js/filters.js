// js/filters.js

function filterAndSortProductsEngine(products, state) {
    let output = [...products];
    
    // Category checks filter
    if (state.activeCategory !== "all") {
        output = output.filter(p => p.category === state.activeCategory);
    }
    
    // Text search filter 
    if (state.searchText) {
        output = output.filter(p => p.title.toLowerCase().includes(state.searchText));
    }
    
    // Sort Select rules
    if (state.sortValue === "price-low") {
        output.sort((a, b) => a.price - b.price);
    } else if (state.sortValue === "price-high") {
        output.sort((a, b) => b.price - a.price);
    } else if (state.sortValue === "rating-best") {
        output.sort((a, b) => b.rating.rate - a.rating.rate);
    } else if (state.sortValue === "name-az") {
        output.sort((a, b) => a.title.localeCompare(b.title));
    }
    
    return output;
}
