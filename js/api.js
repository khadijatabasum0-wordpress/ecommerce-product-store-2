// js/api.js

// API se products fetch karne ka function
async function fetchProductsFromAPI() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("API Fetching Error:", error);
        throw error;
    }
}