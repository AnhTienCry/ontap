/**
 * MINI PROJECT: Live Search App
 * Yêu cầu: Input search → Axios GET → Render kết quả + debounce
 */

const axios = require('axios');

// ===== DEBOUNCE FUNCTION =====
function debounce(fn, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn.apply(this, args), delay);
    };
}

// ===== SEARCH API =====
const API_URL = 'https://jsonplaceholder.typicode.com';

async function searchUsers(query) {
    // TODO: Search users by name
    // Gợi ý: GET /users rồi filter theo query
}

async function searchPosts(query) {
    // TODO: Search posts by title
}

// ===== LIVE SEARCH CLASS =====
class LiveSearch {
    constructor(searchFn, debounceMs = 300) {
        this.searchFn = searchFn;
        this.debouncedSearch = debounce(this.performSearch.bind(this), debounceMs);
        this.results = [];
        this.loading = false;
        this.error = null;
    }
    
    // TODO: Implement performSearch
    async performSearch(query) {
        if (!query.trim()) {
            this.results = [];
            this.renderResults();
            return;
        }
        
        this.loading = true;
        this.error = null;
        
        try {
            // TODO: Call searchFn và lưu results
        } catch (error) {
            // TODO: Handle error
        } finally {
            this.loading = false;
        }
    }
    
    // Simulate typing
    onInputChange(query) {
        console.log(`Typing: "${query}"`);
        this.debouncedSearch(query);
    }
    
    renderResults() {
        console.log("\n--- Search Results ---");
        if (this.loading) {
            console.log("Loading...");
            return;
        }
        if (this.error) {
            console.log("Error:", this.error);
            return;
        }
        if (this.results.length === 0) {
            console.log("No results found");
            return;
        }
        this.results.forEach((item, i) => {
            console.log(`${i + 1}. ${item.name || item.title}`);
        });
    }
}

// ===== TEST =====
async function testLiveSearch() {
    console.log("========================================");
    console.log("       LIVE SEARCH TEST                ");
    console.log("========================================");
    
    const userSearch = new LiveSearch(searchUsers);
    
    // Simulate user typing "john"
    console.log("\nSimulating typing 'john'...");
    userSearch.onInputChange('j');
    await delay(100);
    userSearch.onInputChange('jo');
    await delay(100);
    userSearch.onInputChange('joh');
    await delay(100);
    userSearch.onInputChange('john');
    
    // Wait for debounced search
    await delay(500);
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

testLiveSearch().catch(console.error);
