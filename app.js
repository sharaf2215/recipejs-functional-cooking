// ============================================
// RECIPE DATA
// ============================================

const recipes = [
    {
        id: 1,
        title: "Classic Pasta Carbonara",
        difficulty: "easy",
        time: 20,
        description: "A traditional Roman pasta with eggs, guanciale, and Pecorino Romano cheese.",
        ingredients: ["Pasta", "Eggs", "Guanciale", "Pecorino Romano"]
    },
    {
        id: 2,
        title: "Chocolate Brownies",
        difficulty: "easy",
        time: 35,
        description: "Rich, fudgy brownies perfect for chocolate lovers.",
        ingredients: ["Chocolate", "Butter", "Eggs", "Flour", "Sugar"]
    },
    {
        id: 3,
        title: "Vegetable Stir Fry",
        difficulty: "easy",
        time: 15,
        description: "Quick and healthy stir-fried vegetables with a savory sauce.",
        ingredients: ["Broccoli", "Carrots", "Bell Peppers", "Soy Sauce", "Garlic"]
    },
    {
        id: 4,
        title: "Homemade Pizza",
        difficulty: "medium",
        time: 45,
        description: "Make your own pizza from scratch with fresh dough and toppings.",
        ingredients: ["Flour", "Yeast", "Tomato Sauce", "Mozzarella", "Basil"]
    },
    {
        id: 5,
        title: "Thai Green Curry",
        difficulty: "medium",
        time: 40,
        description: "Creamy and aromatic Thai curry with vegetables and chicken.",
        ingredients: ["Coconut Milk", "Green Curry Paste", "Chicken", "Thai Basil", "Bell Peppers"]
    },
    {
        id: 6,
        title: "Beef Wellington",
        difficulty: "hard",
        time: 120,
        description: "Classic beef Wellington with mushroom duxelles and pastry crust.",
        ingredients: ["Beef Tenderloin", "Puff Pastry", "Mushrooms", "Pâté", "Shallots"]
    },
    {
        id: 7,
        title: "Oysters Rockefeller",
        difficulty: "hard",
        time: 50,
        description: "Elegant baked oysters with herb butter and breadcrumb topping.",
        ingredients: ["Oysters", "Butter", "Herbs", "Breadcrumbs", "Spinach"]
    },
    {
        id: 8,
        title: "Avocado Toast",
        difficulty: "easy",
        time: 10,
        description: "Simple yet delicious avocado toast with fresh toppings.",
        ingredients: ["Bread", "Avocado", "Lemon", "Red Pepper Flakes", "Olive Oil"]
    }
];

// ============================================
// STATE MANAGEMENT
// ============================================

let currentFilter = 'all';
let currentSort = 'none';

// ============================================
// DOM REFERENCES
// ============================================

const recipeContainer = document.querySelector('#recipe-container');
const filterButtons = document.querySelectorAll('.filter-btn');
const sortButtons = document.querySelectorAll('.sort-btn');

// ============================================
// PURE FILTER FUNCTIONS
// ============================================

/**
 * Pure function to filter recipes by difficulty level
 * @param {Array} recipes - Array of recipe objects
 * @param {string} difficulty - Difficulty level ('easy', 'medium', 'hard')
 * @returns {Array} - New array containing only recipes with the specified difficulty
 */
const filterByDifficulty = (recipes, difficulty) => {
    return recipes.filter(recipe => recipe.difficulty === difficulty);
};

/**
 * Pure function to filter recipes by maximum cooking time
 * @param {Array} recipes - Array of recipe objects
 * @param {number} maxTime - Maximum cooking time in minutes
 * @returns {Array} - New array containing only recipes with time <= maxTime
 */
const filterByTime = (recipes, maxTime) => {
    return recipes.filter(recipe => recipe.time <= maxTime);
};

/**
 * Pure function that applies the current filter to recipes
 * Uses switch statement to determine which filter to apply
 * @param {Array} recipes - Array of recipe objects
 * @param {string} filterType - Type of filter ('all', 'easy', 'medium', 'hard', 'quick')
 * @returns {Array} - Filtered array of recipes
 */
const applyFilter = (recipes, filterType) => {
    switch(filterType) {
        case 'easy':
            return filterByDifficulty(recipes, 'easy');
        case 'medium':
            return filterByDifficulty(recipes, 'medium');
        case 'hard':
            return filterByDifficulty(recipes, 'hard');
        case 'quick':
            return filterByTime(recipes, 30);
        case 'all':
        default:
            return recipes;  // Return all recipes (no filter)
    }
};

// ============================================
// PURE SORT FUNCTIONS
// ============================================

/**
 * Pure function to sort recipes by name (A-Z)
 * Uses spread operator to create a copy before sorting (immutable)
 * @param {Array} recipes - Array of recipe objects
 * @returns {Array} - New sorted array
 */
const sortByName = (recipes) => {
    // Create a copy with spread operator, then sort
    return [...recipes].sort((a, b) => a.title.localeCompare(b.title));
};

/**
 * Pure function to sort recipes by cooking time (fastest first)
 * Uses spread operator to create a copy before sorting (immutable)
 * @param {Array} recipes - Array of recipe objects
 * @returns {Array} - New sorted array ordered by time
 */
const sortByTime = (recipes) => {
    // Create a copy with spread operator, then sort
    return [...recipes].sort((a, b) => a.time - b.time);
};

/**
 * Pure function that applies the current sort to recipes
 * Uses switch statement to determine which sort to apply
 * @param {Array} recipes - Array of recipe objects
 * @param {string} sortType - Type of sort ('none', 'name', 'time')
 * @returns {Array} - Sorted array of recipes
 */
const applySort = (recipes, sortType) => {
    switch(sortType) {
        case 'name':
            return sortByName(recipes);
        case 'time':
            return sortByTime(recipes);
        case 'none':
        default:
            return recipes;  // Return as-is (no sorting)
    }
};

// ============================================
// RENDER FUNCTIONS
// ============================================

/**
 * Creates HTML for a single recipe card
 * @param {Object} recipe - Recipe object with id, title, difficulty, time, description, ingredients
 * @returns {string} - HTML string for the recipe card
 */
const createRecipeCard = (recipe) => {
    const difficultyClass = `difficulty-${recipe.difficulty}`;
    
    return `
        <article class="recipe-card" data-recipe-id="${recipe.id}">
            <div class="recipe-header">
                <h2>${recipe.title}</h2>
                <div class="recipe-tags">
                    <span class="tag ${difficultyClass}">
                        ${recipe.difficulty.charAt(0).toUpperCase() + recipe.difficulty.slice(1)}
                    </span>
                </div>
            </div>
            <div class="recipe-body">
                <p class="recipe-description">${recipe.description}</p>
                <div class="recipe-meta">
                    <div class="meta-item">
                        <span class="meta-label">Time</span>
                        <span class="meta-value">${recipe.time}m</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Ingredients</span>
                        <span class="meta-value">${recipe.ingredients.length}</span>
                    </div>
                </div>
            </div>
        </article>
    `;
};

/**
 * Renders an array of recipes to the DOM
 * Clears existing content and adds new recipe cards
 * @param {Array} recipesToRender - Array of recipe objects to display
 */
const renderRecipes = (recipesToRender) => {
    recipeContainer.innerHTML = '';
    
    if (recipesToRender.length === 0) {
        recipeContainer.innerHTML = '<p class="no-recipes">No recipes match your filters.</p>';
        return;
    }
    
    const recipesHTML = recipesToRender.map(createRecipeCard).join('');
    recipeContainer.innerHTML = recipesHTML;
};

// ============================================
// MAIN UPDATE FUNCTION
// ============================================

/**
 * Main orchestration function that combines filter, sort, and render
 * This is the heart of the functional pipeline
 * Flow: recipes → filter → sort → render
 */
const updateDisplay = () => {
    // Step 1: Start with all recipes
    let recipesToDisplay = recipes;
    
    // Step 2: Apply current filter
    recipesToDisplay = applyFilter(recipesToDisplay, currentFilter);
    
    // Step 3: Apply current sort
    recipesToDisplay = applySort(recipesToDisplay, currentSort);
    
    // Step 4: Render the filtered and sorted recipes
    renderRecipes(recipesToDisplay);
    
    // Step 5: Log for debugging
    console.log(`Displaying ${recipesToDisplay.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`);
};

// ============================================
// UI HELPER FUNCTIONS
// ============================================

/**
 * Updates the visual state of filter and sort buttons
 * Adds .active class to the button matching the current state
 * Removes .active class from all other buttons
 */
const updateActiveButtons = () => {
    // Update filter buttons
    filterButtons.forEach(btn => {
        const filterType = btn.dataset.filter;
        if (filterType === currentFilter) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Update sort buttons
    sortButtons.forEach(btn => {
        const sortType = btn.dataset.sort;
        if (sortType === currentSort) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
};

// ============================================
// EVENT HANDLERS
// ============================================

/**
 * Handles filter button clicks
 * Updates state, button styles, and display
 * @param {Event} event - Click event from filter button
 */
const handleFilterClick = (event) => {
    const filterType = event.target.dataset.filter;
    
    // Update state
    currentFilter = filterType;
    
    // Update UI
    updateActiveButtons();
    updateDisplay();
    
    console.log(`Filter changed to: ${filterType}`);
};

/**
 * Handles sort button clicks
 * Updates state, button styles, and display
 * @param {Event} event - Click event from sort button
 */
const handleSortClick = (event) => {
    const sortType = event.target.dataset.sort;
    
    // Update state
    currentSort = sortType;
    
    // Update UI
    updateActiveButtons();
    updateDisplay();
    
    console.log(`Sort changed to: ${sortType}`);
};

// ============================================
// EVENT LISTENER SETUP
// ============================================

/**
 * Attaches click event listeners to all filter and sort buttons
 * Uses forEach to iterate through NodeList of buttons
 */
const setupEventListeners = () => {
    // Attach click handlers to all filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', handleFilterClick);
    });
    
    // Attach click handlers to all sort buttons
    sortButtons.forEach(btn => {
        btn.addEventListener('click', handleSortClick);
    });
    
    console.log('✅ Event listeners attached!');
};

// ============================================
// INITIALIZATION
// ============================================

// Set up event listeners on page load
setupEventListeners();

// Initial render with default filter/sort
updateDisplay();

console.log('🍳 RecipeJS App initialized with functional programming concepts!');
console.log('📊 Total recipes available:', recipes.length);
