# RecipeJS - Key Code Snippets Reference

## 1. Pure Filter Functions

```javascript
// Pure function - returns NEW array, doesn't mutate original
const filterByDifficulty = (recipes, difficulty) => {
    return recipes.filter(recipe => recipe.difficulty === difficulty);
};

const filterByTime = (recipes, maxTime) => {
    return recipes.filter(recipe => recipe.time <= maxTime);
};
```

## 2. Pure Sort Functions

```javascript
// Pure function - creates copy with spread operator, then sorts
const sortByName = (recipes) => {
    return [...recipes].sort((a, b) => a.title.localeCompare(b.title));
};

const sortByTime = (recipes) => {
    return [...recipes].sort((a, b) => a.time - b.time);
};
```

## 3. Main Orchestration Function

```javascript
const updateDisplay = () => {
    let recipesToDisplay = recipes;
    recipesToDisplay = applyFilter(recipesToDisplay, currentFilter);
    recipesToDisplay = applySort(recipesToDisplay, currentSort);
    renderRecipes(recipesToDisplay);
    console.log(`Displaying ${recipesToDisplay.length} recipes`);
};
```

## 4. Event Handlers

```javascript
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
```

## 5. Event Listener Setup

```javascript
const setupEventListeners = () => {
    filterButtons.forEach(btn => {
        btn.addEventListener('click', handleFilterClick);
    });
    sortButtons.forEach(btn => {
        btn.addEventListener('click', handleSortClick);
    });
};
```

## 6. Render Function

```javascript
const renderRecipes = (recipesToRender) => {
    recipeContainer.innerHTML = '';
    const recipesHTML = recipesToRender.map(createRecipeCard).join('');
    recipeContainer.innerHTML = recipesHTML;
};
```

## 7. Button State Management

```javascript
const updateActiveButtons = () => {
    filterButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === currentFilter);
    });
    sortButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.sort === currentSort);
    });
};
```

## 8. HTML Button Structure

```html
<button class="filter-btn active" data-filter="all">Show All</button>
<button class="filter-btn" data-filter="easy">Easy</button>
<button class="sort-btn" data-sort="name">Name (A-Z)</button>
```

## 9. CSS Active State

```css
.filter-btn.active,
.sort-btn.active {
    background: #667eea;
    color: white;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}
```

## 10. Data Flow Example

```javascript
// When user clicks "Easy" filter button:
1. handleFilterClick() executes
2. currentFilter = 'easy'
3. updateActiveButtons() highlights "Easy" button
4. updateDisplay() executes:
   a. Start with 8 recipes
   b. Apply filter: filterByDifficulty(recipes, 'easy') → 4 recipes
   c. Apply sort: applySort(recipes, currentSort) → 4 recipes
   d. renderRecipes() displays 4 recipe cards
5. User sees filtered results
```

## Functional Programming Principles Demonstrated

### Pure Function Example
```javascript
// ❌ IMPURE - modifies external state
let count = 0;
const countRecipes = (recipes) => {
    count = recipes.length;  // Side effect!
    return recipes;
};

// ✅ PURE - no side effects
const countRecipes = (recipes) => recipes.length;
```

### Immutability Example
```javascript
// ❌ IMPURE - mutates original array
const sortPizzas = (recipes) => {
    return recipes.sort((a, b) => a.title.localeCompare(b.title));
};

// ✅ PURE - creates new array
const sortPizzas = (recipes) => {
    return [...recipes].sort((a, b) => a.title.localeCompare(b.title));
};
```

### Higher-Order Function Example
```javascript
// HOF - takes function as parameter
const applyFilter = (recipes, filterType) => {
    const filterFn = getFilterFunction(filterType);
    return recipes.filter(filterFn);  // filter() is also a HOF
};
```

### Function Composition Example
```javascript
// Compose multiple functions
const filterAndSort = (recipes, filter, sort) => {
    return applySort(applyFilter(recipes, filter), sort);
};

// Even more composable
const pipeline = (recipes) =>
    renderRecipes(
        applySort(
            applyFilter(recipes, currentFilter),
            currentSort
        )
    );
```

---

**Learn More:** Check IMPLEMENTATION.md and TEST_REPORT.md for detailed explanations!
