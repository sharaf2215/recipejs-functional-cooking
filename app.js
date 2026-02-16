/**
 * ============================================
 * RecipeJS - Functional Cooking App
 * IIFE Module Pattern with Recursion
 * Features: Search, Favorites, Filters, Sorts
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
                "Preheat oven to 250C (480F)",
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
                "Preheat oven to 200C (390F)",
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
                "Roast sweet potato at 200C for 20 minutes",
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
                "Preheat oven to 200C (390F)",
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
    let searchQuery = '';
    let favorites = JSON.parse(localStorage.getItem('recipeFavorites')) || [];
    let debounceTimer;

    // ============================================
    // PRIVATE: DOM REFERENCES
    // ============================================

    const recipeContainer = document.querySelector('#recipe-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const sortButtons = document.querySelectorAll('.sort-btn');
    const searchInput = document.querySelector('#search-input');
    const clearSearchBtn = document.querySelector('#clear-search');
    const recipeCountDisplay = document.querySelector('#recipe-count');

    // ============================================
    // PRIVATE: RECURSIVE FUNCTION FOR STEPS
    // ============================================

    const renderSteps = (steps, level = 0) => {
        const listClass = level === 0 ? 'steps-list' : 'substeps-list';
        let html = `<ol class="${listClass}">`;

        steps.forEach(step => {
            if (typeof step === 'string') {
                html += `<li>${step}</li>`;
            } else if (typeof step === 'object' && step.text) {
                html += `<li>`;
                html += step.text;

                if (step.substeps && step.substeps.length > 0) {
                    html += renderSteps(step.substeps, level + 1);
                }

                html += `</li>`;
            }
        });

        html += `</ol>`;
        return html;
    };

    const createStepsHTML = (steps) => {
        if (!steps || steps.length === 0) {
            return '<p>No steps available</p>';
        }
        return renderSteps(steps);
    };

    // ============================================
    // PRIVATE: CREATE RECIPE CARD
    // ============================================

    const createRecipeCard = (recipe) => {
        const isFavorited = favorites.includes(recipe.id);
        const heartIcon = isFavorited ? '' : '';

        return `
            <div class="recipe-card" data-id="${recipe.id}">
                <button class="favorite-btn ${isFavorited ? 'favorited' : ''}" 
                        data-recipe-id="${recipe.id}">
                    ${heartIcon}
                </button>

                <h3>${recipe.title}</h3>
                <div class="recipe-meta">
                    <span> ${recipe.time} min</span>
                    <span class="difficulty ${recipe.difficulty}">${recipe.difficulty.toUpperCase()}</span>
                </div>
                <p>${recipe.description}</p>

                <div class="card-actions">
                    <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="steps">
                         Show Steps
                    </button>
                    <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="ingredients">
                         Show Ingredients
                    </button>
                </div>

                <div class="ingredients-container" data-recipe-id="${recipe.id}">
                    <h4> Ingredients:</h4>
                    <ul>
                        ${recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
                    </ul>
                </div>

                <div class="steps-container" data-recipe-id="${recipe.id}">
                    <h4> Cooking Steps:</h4>
                    ${createStepsHTML(recipe.steps)}
                </div>
            </div>
        `;
    };

    // ============================================
    // PRIVATE: FILTER FUNCTIONS
    // ============================================

    const filterByDifficulty = (recipesToFilter, difficulty) => {
        if (difficulty === 'all') {
            return recipesToFilter;
        }
        return recipesToFilter.filter(recipe => recipe.difficulty === difficulty);
    };

    const filterBySearch = (recipesToFilter, query) => {
        if (!query || query.trim() === '') {
            return recipesToFilter;
        }

        const lowerQuery = query.toLowerCase().trim();

        return recipesToFilter.filter(recipe => {
            const titleMatch = recipe.title.toLowerCase().includes(lowerQuery);

            const ingredientMatch = recipe.ingredients.some(ingredient =>
                ingredient.toLowerCase().includes(lowerQuery)
            );

            const descriptionMatch = recipe.description.toLowerCase().includes(lowerQuery);

            return titleMatch || ingredientMatch || descriptionMatch;
        });
    };

    const filterFavorites = (recipesToFilter) => {
        return recipesToFilter.filter(recipe => favorites.includes(recipe.id));
    };

    const applyFilter = (recipesToFilter, filterType) => {
        switch (filterType) {
            case 'easy':
                return filterByDifficulty(recipesToFilter, 'easy');
            case 'medium':
                return filterByDifficulty(recipesToFilter, 'medium');
            case 'hard':
                return filterByDifficulty(recipesToFilter, 'hard');
            case 'favorites':
                return filterFavorites(recipesToFilter);
            case 'all':
            default:
                return recipesToFilter;
        }
    };

    // ============================================
    // PRIVATE: SORT FUNCTIONS
    // ============================================

    const sortByName = (recipesToSort) => {
        return [...recipesToSort].sort((a, b) => a.title.localeCompare(b.title));
    };

    const sortByTime = (recipesToSort) => {
        return [...recipesToSort].sort((a, b) => a.time - b.time);
    };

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
    // PRIVATE: UI HELPER FUNCTIONS
    // ============================================

    const updateActiveButtons = () => {
        filterButtons.forEach(btn => {
            if (btn.dataset.filter === currentFilter) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        sortButtons.forEach(btn => {
            if (btn.dataset.sort === currentSort) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    };

    const updateRecipeCounter = (showing, total) => {
        if (recipeCountDisplay) {
            recipeCountDisplay.textContent = `Showing ${showing} of ${total} recipes`;
        }
    };

    // ============================================
    // PRIVATE: UPDATE DISPLAY
    // ============================================

    const updateDisplay = () => {
        let results = filterBySearch(recipes, searchQuery);
        results = applyFilter(results, currentFilter);
        results = applySort(results, currentSort);

        filteredAndSortedRecipes = results;

        updateRecipeCounter(results.length, recipes.length);

        renderRecipes(results);
    };

    // ============================================
    // PRIVATE: FAVORITES MANAGEMENT
    // ============================================

    const saveFavorites = () => {
        localStorage.setItem('recipeFavorites', JSON.stringify(favorites));
    };

    const toggleFavorite = (recipeId) => {
        const id = parseInt(recipeId);

        if (favorites.includes(id)) {
            favorites = favorites.filter(favId => favId !== id);
        } else {
            favorites.push(id);
        }

        saveFavorites();
        updateDisplay();
    };

    // ============================================
    // PRIVATE: EVENT HANDLERS
    // ============================================

    const handleFilterClick = (event) => {
        currentFilter = event.target.dataset.filter;
        updateActiveButtons();
        updateDisplay();
    };

    const handleSortClick = (event) => {
        currentSort = event.target.dataset.sort;
        updateActiveButtons();
        updateDisplay();
    };

    const handleToggleClick = (event) => {
        if (!event.target.classList.contains('toggle-btn')) {
            return;
        }

        const button = event.target;
        const recipeId = button.dataset.recipeId;
        const toggleType = button.dataset.toggle;

        const containerClass = toggleType === 'steps' ? 'steps-container' : 'ingredients-container';
        const container = document.querySelector(`.${containerClass}[data-recipe-id="${recipeId}"]`);

        if (container) {
            container.classList.toggle('visible');

            const isVisible = container.classList.contains('visible');
            if (toggleType === 'steps') {
                button.textContent = isVisible ? ' Hide Steps' : ' Show Steps';
            } else {
                button.textContent = isVisible ? ' Hide Ingredients' : ' Show Ingredients';
            }
        }
    };

    const handleSearchInput = (event) => {
        const query = event.target.value;

        if (clearSearchBtn) {
            clearSearchBtn.style.display = query ? 'block' : 'none';
        }

        clearTimeout(debounceTimer);

        debounceTimer = setTimeout(() => {
            searchQuery = query;
            updateDisplay();
        }, 300);
    };

    const handleClearSearch = () => {
        searchQuery = '';
        if (searchInput) {
            searchInput.value = '';
        }
        if (clearSearchBtn) {
            clearSearchBtn.style.display = 'none';
        }
        updateDisplay();
    };

    const handleFavoriteClick = (event) => {
        if (!event.target.classList.contains('favorite-btn')) {
            return;
        }

        const recipeId = event.target.dataset.recipeId;
        toggleFavorite(recipeId);
    };

    // ============================================
    // PRIVATE: SETUP EVENT LISTENERS
    // ============================================

    const setupEventListeners = () => {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', handleFilterClick);
        });

        sortButtons.forEach(btn => {
            btn.addEventListener('click', handleSortClick);
        });

        recipeContainer.addEventListener('click', handleToggleClick);

        if (searchInput) {
            searchInput.addEventListener('input', handleSearchInput);
        }

        if (clearSearchBtn) {
            clearSearchBtn.addEventListener('click', handleClearSearch);
        }

        recipeContainer.addEventListener('click', handleFavoriteClick);

        console.log(' Event listeners attached!');
    };

    // ============================================
    // PRIVATE: INITIALIZATION
    // ============================================

    const init = () => {
        console.log('%c RecipeApp initializing...', 'color: #667eea; font-weight: bold; font-size: 14px;');
        setupEventListeners();
        updateActiveButtons();
        updateDisplay();

        console.log('%c RecipeApp ready!', 'color: #667eea; font-weight: bold; font-size: 14px;');
        console.log(`%c ${recipes.length} recipes loaded`, 'color: #28a745; font-size: 12px;');
        console.log(`%c  ${favorites.length} favorites saved`, 'color: #dc3545; font-size: 12px;');
    };

    // ============================================
    // PUBLIC API
    // ============================================

    return {
        init,
        updateDisplay,
        getRecipes: () => recipes,
        getDisplayedRecipes: () => filteredAndSortedRecipes
    };

})();

// ============================================
// START THE APPLICATION
// ============================================

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        RecipeApp.init();
    });
} else {
    RecipeApp.init();
}
