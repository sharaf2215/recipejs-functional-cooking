/**
 * ============================================
 * RecipeJS - Functional Cooking App
 * IIFE Module Pattern with Recursion
 * ============================================
 */

const RecipeApp = (() => {
    
    // ============================================
    // PRIVATE: RECIPE DATA
    // ============================================
    
    const recipes = [
        {
            id: 1,
            title: "Classic Spaghetti Carbonara",
            time: 25,
            difficulty: "easy",
            description: "A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.",
            category: "pasta",
            ingredients: [
                "400g spaghetti",
                "200g pancetta or guanciale",
                "4 large eggs",
                "100g Pecorino Romano cheese",
                "Black pepper",
                "Salt"
            ],
            steps: [
                "Bring a large pot of salted water to boil",
                "Cook spaghetti according to package directions",
                {
                    text: "Prepare the sauce",
                    substeps: [
                        "Beat eggs in a bowl",
                        "Grate cheese and add to eggs",
                        "Add generous black pepper",
                        "Mix well"
                    ]
                },
                "Cook pancetta in a large pan until crispy",
                "Drain pasta, reserve 1 cup pasta water",
                "Add hot pasta to pancetta pan (off heat)",
                "Quickly mix in egg mixture, adding pasta water to create creamy sauce",
                "Serve immediately with extra cheese"
            ]
        },
        {
            id: 2,
            title: "Margherita Pizza",
            time: 30,
            difficulty: "medium",
            description: "Traditional Italian pizza with fresh mozzarella, tomato, and basil.",
            category: "pizza",
            ingredients: [
                "500g pizza dough",
                "200ml tomato sauce",
                "300g fresh mozzarella",
                "Fresh basil leaves",
                "Olive oil",
                "Salt and pepper"
            ],
            steps: [
                "Preheat oven to 250°C (480°F)",
                {
                    text: "Prepare the base",
                    substeps: [
                        "Stretch pizza dough on floured surface",
                        "Place on pizza stone or baking sheet",
                        "Brush edges with olive oil"
                    ]
                },
                "Spread tomato sauce evenly on dough",
                "Tear fresh mozzarella and distribute on sauce",
                "Drizzle with olive oil",
                "Add salt and pepper to taste",
                "Bake for 12-15 minutes until crust is golden",
                "Top with fresh basil after baking",
                "Cool for 2 minutes before serving"
            ]
        },
        {
            id: 3,
            title: "Thai Green Curry",
            time: 40,
            difficulty: "medium",
            description: "Aromatic Thai curry with coconut milk, vegetables, and spices.",
            category: "curry",
            ingredients: [
                "400ml coconut milk",
                "2 tbsp Thai green curry paste",
                "300g chicken or tofu",
                "100g green beans",
                "1 red bell pepper",
                "3 cloves garlic",
                "1 tbsp fish sauce",
                "1 tbsp palm sugar",
                "Fresh basil"
            ],
            steps: [
                "Cut chicken or tofu into bite-sized pieces",
                "Slice vegetables: bell pepper, green beans, and garlic",
                {
                    text: "Make the curry paste base",
                    substeps: [
                        "Heat coconut milk in a large pot",
                        "Add green curry paste slowly",
                        "Stir until well combined",
                        "Bring to a gentle simmer"
                    ]
                },
                "Add chicken/tofu to the pot",
                "Cook for 10 minutes until nearly cooked through",
                "Add bell pepper and green beans",
                "Cook for 5 more minutes",
                "Season with fish sauce and palm sugar",
                "Top with fresh basil",
                "Serve with jasmine rice"
            ]
        },
        {
            id: 4,
            title: "Chocolate Lava Cake",
            time: 20,
            difficulty: "hard",
            description: "Decadent chocolate cake with a molten chocolate center.",
            category: "dessert",
            ingredients: [
                "200g dark chocolate",
                "100g butter",
                "3 eggs",
                "2 tbsp sugar",
                "2 tbsp flour",
                "1 tsp vanilla extract",
                "Butter for ramekins",
                "Powdered sugar",
                "Vanilla ice cream"
            ],
            steps: [
                "Preheat oven to 200°C (390°F)",
                "Butter and flour 4 ramekins",
                {
                    text: "Prepare chocolate mixture",
                    substeps: [
                        "Chop chocolate into small pieces",
                        "Cut butter into cubes",
                        {
                            text: "Melt together",
                            substeps: [
                                "Combine chocolate and butter in bowl",
                                "Heat over double boiler",
                                "Stir until smooth",
                                "Remove from heat and cool slightly"
                            ]
                        },
                        "Whisk eggs with sugar until pale",
                        "Fold egg mixture into chocolate",
                        "Add flour and vanilla extract",
                        "Mix gently until combined"
                    ]
                },
                "Divide batter evenly among ramekins",
                "Place on baking sheet",
                "Bake for 12-14 minutes until edges are firm but center is soft",
                "Cool for 1 minute",
                "Invert onto serving plates",
                "Dust with powdered sugar",
                "Serve immediately with vanilla ice cream"
            ]
        },
        {
            id: 5,
            title: "Quinoa Buddha Bowl",
            time: 35,
            difficulty: "easy",
            description: "Healthy and nutritious bowl with quinoa, vegetables, and tahini dressing.",
            category: "salad",
            ingredients: [
                "1 cup cooked quinoa",
                "1 cup roasted sweet potato",
                "100g cooked chickpeas",
                "1 cup fresh spinach",
                "1 cucumber",
                "1 carrot",
                "2 tbsp tahini",
                "Lemon juice",
                "Olive oil",
                "Salt and pepper"
            ],
            steps: [
                "Cook quinoa according to package directions",
                "Peel and chop sweet potato into cubes",
                "Roast sweet potato at 200°C for 20 minutes",
                {
                    text: "Prepare vegetables",
                    substeps: [
                        "Wash spinach thoroughly",
                        "Peel and slice cucumber",
                        "Peel and grate carrot",
                        "Drain and rinse chickpeas"
                    ]
                },
                {
                    text: "Make tahini dressing",
                    substeps: [
                        "Combine tahini with lemon juice",
                        "Add olive oil gradually",
                        "Whisk until smooth and creamy",
                        "Season with salt and pepper"
                    ]
                },
                "Arrange quinoa as base in bowl",
                "Add all prepared vegetables",
                "Drizzle with tahini dressing",
                "Top with extra seeds or nuts if desired"
            ]
        },
        {
            id: 6,
            title: "Beef Tacos",
            time: 22,
            difficulty: "easy",
            description: "Quick and delicious beef tacos with fresh toppings.",
            category: "mexican",
            ingredients: [
                "500g ground beef",
                "8 taco shells",
                "1 onion",
                "2 cloves garlic",
                "1 tbsp taco seasoning",
                "Shredded lettuce",
                "Diced tomatoes",
                "Shredded cheese",
                "Sour cream",
                "Salsa"
            ],
            steps: [
                "Dice onion and mince garlic",
                "Heat oil in a large skillet over medium-high heat",
                "Add onion and garlic, cook until fragrant",
                "Add ground beef, breaking it up as it cooks",
                "Cook until beef is browned (about 5 minutes)",
                "Drain excess fat if necessary",
                "Stir in taco seasoning and 2 tablespoons water",
                "Simmer for 3 minutes",
                "Warm taco shells according to package directions",
                "Prepare toppings: lettuce, tomatoes, cheese, sour cream",
                "Fill each shell with seasoned beef",
                "Top with desired toppings",
                "Serve immediately with salsa"
            ]
        },
        {
            id: 7,
            title: "Salmon en Papillote",
            time: 28,
            difficulty: "hard",
            description: "Elegant baked salmon with vegetables in parchment paper.",
            category: "seafood",
            ingredients: [
                "2 salmon fillets (200g each)",
                "2 tbsp butter",
                "1 lemon",
                "2 cups mixed vegetables",
                "2 cloves garlic",
                "Fresh dill",
                "Salt and pepper",
                "White wine"
            ],
            steps: [
                "Preheat oven to 200°C (390°F)",
                {
                    text: "Prepare parchment packets",
                    substeps: [
                        "Cut two large pieces of parchment paper",
                        "Place butter on center of each",
                        "Slice lemon and minced garlic, divide between packets",
                        "Add mixed vegetables to packets"
                    ]
                },
                {
                    text: "Prepare salmon",
                    substeps: [
                        "Pat salmon fillets dry",
                        "Season with salt and pepper",
                        "Place on top of vegetables in packets",
                        "Add dill sprigs",
                        "Drizzle with white wine"
                    ]
                },
                "Fold parchment paper to seal packets",
                "Place packets on baking sheet",
                "Bake for 12-15 minutes",
                "Carefully open packets (watch for steam)",
                "Transfer to serving plates",
                "Serve immediately with the cooking liquid"
            ]
        },
        {
            id: 8,
            title: "Vegetable Stir-Fry",
            time: 18,
            difficulty: "easy",
            description: "Quick and colorful stir-fried vegetables with soy sauce.",
            category: "asian",
            ingredients: [
                "3 tbsp vegetable oil",
                "2 cups broccoli florets",
                "1 bell pepper",
                "1 carrot",
                "100g snap peas",
                "3 cloves garlic",
                "1 tbsp ginger",
                "3 tbsp soy sauce",
                "1 tbsp sesame oil",
                "Sesame seeds"
            ],
            steps: [
                "Cut all vegetables: broccoli, bell pepper, carrot, snap peas",
                "Mince garlic and ginger",
                "Heat vegetable oil in a large wok or skillet",
                "Add garlic and ginger, stir for 30 seconds",
                "Add broccoli and carrot, cook for 3 minutes",
                "Add bell pepper and snap peas",
                "Cook for 2 more minutes",
                "Pour soy sauce and sesame oil over vegetables",
                "Toss to coat evenly",
                "Cook for 1 minute more",
                "Transfer to serving dish",
                "Garnish with sesame seeds",
                "Serve with rice or noodles"
            ]
        }
    ];
    
    // ============================================
    // PRIVATE: STATE VARIABLES
    // ============================================
    
    let currentFilter = 'all';
    let currentSort = 'none';
    let filteredAndSortedRecipes = [...recipes];
    
    // ============================================
    // PRIVATE: DOM REFERENCES
    // ============================================
    
    const recipeContainer = document.querySelector('#recipe-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const sortButtons = document.querySelectorAll('.sort-btn');
    
    // ============================================
    // PRIVATE: RECURSIVE FUNCTION FOR STEPS
    // ============================================
    
    /**
     * Recursively render steps with support for nested substeps
     * @param {Array} steps - Array of steps (can include nested objects)
     * @param {number} level - Current nesting level (for CSS class)
     * @returns {string} HTML string for the steps list
     */
    const renderSteps = (steps, level = 0) => {
        // Determine CSS class based on nesting level
        const listClass = level === 0 ? 'steps-list' : 'substeps-list';
        
        let html = `<ol class="${listClass}">`;
        
        steps.forEach(step => {
            // Check if step is string or object with substeps
            if (typeof step === 'string') {
                // Simple step - just render as list item
                html += `<li>${step}</li>`;
            } else if (typeof step === 'object' && step.text) {
                // Nested step - has text and substeps
                html += `<li>`;
                html += step.text;
                
                // Recursively call renderSteps for substeps
                if (step.substeps && step.substeps.length > 0) {
                    // RECURSIVE CALL - Handles any depth of nesting!
                    html += renderSteps(step.substeps, level + 1);
                }
                
                html += `</li>`;
            }
        });
        
        html += `</ol>`;
        return html;
    };
    
    // ============================================
    // PRIVATE: CREATE STEPS HTML
    // ============================================
    
    /**
     * Wrapper function to create steps HTML for a recipe
     * @param {Array} steps - Recipe steps array
     * @returns {string} HTML for steps
     */
    const createStepsHTML = (steps) => {
        if (!steps || steps.length === 0) {
            return '<p>No steps available</p>';
        }
        
        return renderSteps(steps);
    };
    
    // ============================================
    // PRIVATE: CREATE RECIPE CARD
    // ============================================
    
    /**
     * Create HTML for a single recipe card with toggle buttons
     * @param {Object} recipe - Recipe object
     * @returns {string} HTML for recipe card
     */
    const createRecipeCard = (recipe) => {
        return `
            <div class="recipe-card" data-id="${recipe.id}">
                <h3>${recipe.title}</h3>
                <div class="recipe-meta">
                    <span>⏱️ ${recipe.time} min</span>
                    <span class="difficulty ${recipe.difficulty}">${recipe.difficulty.toUpperCase()}</span>
                </div>
                <p>${recipe.description}</p>
                
                <!-- Toggle Buttons -->
                <div class="card-actions">
                    <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="steps">
                        📋 Show Steps
                    </button>
                    <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="ingredients">
                        🥗 Show Ingredients
                    </button>
                </div>
                
                <!-- Ingredients Section (hidden by default) -->
                <div class="ingredients-container" data-recipe-id="${recipe.id}">
                    <h4>🥗 Ingredients:</h4>
                    <ul>
                        ${recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
                    </ul>
                </div>
                
                <!-- Steps Section (hidden by default) -->
                <div class="steps-container" data-recipe-id="${recipe.id}">
                    <h4>📋 Cooking Steps:</h4>
                    ${createStepsHTML(recipe.steps)}
                </div>
            </div>
        `;
    };
    
    // ============================================
    // PRIVATE: FILTER FUNCTIONS
    // ============================================
    
    /**
     * Filter recipes by difficulty level
     * @param {Array} recipesToFilter - Array of recipes
     * @param {string} difficulty - Difficulty level
     * @returns {Array} Filtered recipes
     */
    const filterByDifficulty = (recipesToFilter, difficulty) => {
        if (difficulty === 'all') {
            return recipesToFilter;
        }
        return recipesToFilter.filter(recipe => recipe.difficulty === difficulty);
    };
    
    /**
     * Apply filter to recipes
     * @param {Array} recipesToFilter - Array of recipes
     * @param {string} filterType - Filter type
     * @returns {Array} Filtered recipes
     */
    const applyFilter = (recipesToFilter, filterType) => {
        return filterByDifficulty(recipesToFilter, filterType);
    };
    
    // ============================================
    // PRIVATE: SORT FUNCTIONS
    // ============================================
    
    /**
     * Sort recipes by name (A-Z)
     * @param {Array} recipesToSort - Array of recipes
     * @returns {Array} Sorted recipes
     */
    const sortByName = (recipesToSort) => {
        return [...recipesToSort].sort((a, b) => a.title.localeCompare(b.title));
    };
    
    /**
     * Sort recipes by time (quick first)
     * @param {Array} recipesToSort - Array of recipes
     * @returns {Array} Sorted recipes
     */
    const sortByTime = (recipesToSort) => {
        return [...recipesToSort].sort((a, b) => a.time - b.time);
    };
    
    /**
     * Apply sort to recipes
     * @param {Array} recipesToSort - Array of recipes
     * @param {string} sortType - Sort type
     * @returns {Array} Sorted recipes
     */
    const applySort = (recipesToSort, sortType) => {
        switch (sortType) {
            case 'name':
                return sortByName(recipesToSort);
            case 'time':
                return sortByTime(recipesToSort);
            default:
                return recipesToSort;
        }
    };
    
    // ============================================
    // PRIVATE: RENDER RECIPES
    // ============================================
    
    /**
     * Render recipe cards to the DOM
     * @param {Array} recipesToRender - Array of recipes to display
     */
    const renderRecipes = (recipesToRender) => {
        recipeContainer.innerHTML = '';
        
        if (recipesToRender.length === 0) {
            recipeContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: white; padding: 2rem;">No recipes found</p>';
            return;
        }
        
        recipesToRender.forEach(recipe => {
            recipeContainer.innerHTML += createRecipeCard(recipe);
        });
    };
    
    // ============================================
    // PRIVATE: UPDATE DISPLAY
    // ============================================
    
    /**
     * Update the display by applying filters and sorts
     */
    const updateDisplay = () => {
        // Apply filter first
        let results = applyFilter(recipes, currentFilter);
        
        // Then apply sort
        results = applySort(results, currentSort);
        
        // Store for reference
        filteredAndSortedRecipes = results;
        
        // Render to DOM
        renderRecipes(results);
    };
    
    // ============================================
    // PRIVATE: UPDATE ACTIVE BUTTONS
    // ============================================
    
    /**
     * Update visual state of filter and sort buttons
     */
    const updateActiveButtons = () => {
        // Update filter buttons
        filterButtons.forEach(btn => {
            if (btn.dataset.filter === currentFilter) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        // Update sort buttons
        sortButtons.forEach(btn => {
            if (btn.dataset.sort === currentSort) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    };
    
    // ============================================
    // PRIVATE: EVENT HANDLERS
    // ============================================
    
    /**
     * Handle filter button clicks
     * @param {Event} event - Click event
     */
    const handleFilterClick = (event) => {
        currentFilter = event.target.dataset.filter;
        updateActiveButtons();
        updateDisplay();
    };
    
    /**
     * Handle sort button clicks
     * @param {Event} event - Click event
     */
    const handleSortClick = (event) => {
        currentSort = event.target.dataset.sort;
        updateActiveButtons();
        updateDisplay();
    };
    
    /**
     * Handle toggle button clicks (Event Delegation)
     * Expands/collapses ingredients or steps containers
     * @param {Event} event - Click event
     */
    const handleToggleClick = (event) => {
        // Check if clicked element is a toggle button
        if (!event.target.classList.contains('toggle-btn')) {
            return;  // Not a toggle button, ignore
        }
        
        const button = event.target;
        const recipeId = button.dataset.recipeId;
        const toggleType = button.dataset.toggle;  // "steps" or "ingredients"
        
        // Find the corresponding container
        const containerClass = toggleType === 'steps' ? 'steps-container' : 'ingredients-container';
        const container = document.querySelector(`.${containerClass}[data-recipe-id="${recipeId}"]`);
        
        // Toggle visibility
        if (container) {
            container.classList.toggle('visible');
            
            // Update button text to reflect state
            const isVisible = container.classList.contains('visible');
            if (toggleType === 'steps') {
                button.textContent = isVisible ? '📋 Hide Steps' : '📋 Show Steps';
            } else {
                button.textContent = isVisible ? '🥗 Hide Ingredients' : '🥗 Show Ingredients';
            }
        }
    };
    
    // ============================================
    // PRIVATE: SETUP EVENT LISTENERS
    // ============================================
    
    /**
     * Setup all event listeners for the app
     */
    const setupEventListeners = () => {
        // Filter buttons - individual listeners
        filterButtons.forEach(btn => {
            btn.addEventListener('click', handleFilterClick);
        });
        
        // Sort buttons - individual listeners
        sortButtons.forEach(btn => {
            btn.addEventListener('click', handleSortClick);
        });
        
        // Toggle buttons - Event delegation (one listener on parent)
        // This works for all current and future toggle buttons
        recipeContainer.addEventListener('click', handleToggleClick);
        
        console.log('✓ Event listeners attached!');
    };
    
    // ============================================
    // PRIVATE: INITIALIZATION
    // ============================================
    
    /**
     * Initialize the app
     */
    const init = () => {
        console.log('%cRecipeApp initializing...', 'color: #667eea; font-weight: bold; font-size: 14px;');
        
        setupEventListeners();
        updateActiveButtons();
        updateDisplay();
        
        console.log('%cRecipeApp ready! 🍳', 'color: #667eea; font-weight: bold; font-size: 14px;');
    };
    
    // ============================================
    // PUBLIC API
    // ============================================
    // Only these methods are accessible from outside the IIFE
    
    return {
        /**
         * Initialize the application
         */
        init: init,
        
        /**
         * Public method to update display (used by event handlers)
         */
        updateDisplay: updateDisplay,
        
        /**
         * Public method to get current recipes (for debugging)
         */
        getRecipes: () => recipes,
        
        /**
         * Public method to get filtered and sorted recipes
         */
        getDisplayedRecipes: () => filteredAndSortedRecipes
    };
    
})();

// ============================================
// START THE APPLICATION
// ============================================

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        RecipeApp.init();
    });
} else {
    // DOM already loaded
    RecipeApp.init();
}
