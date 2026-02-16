# RecipeJS - Functional Cooking

A recipe application built with **functional programming principles** in JavaScript. Features filter and sort functionality using pure functions, higher-order functions, and immutable data transformations.

## 🎯 Features Implemented

### Filter Buttons
- **Show All**: Display all recipes
- **Easy**: Filter recipes by easy difficulty
- **Medium**: Filter recipes by medium difficulty
- **Hard**: Filter recipes by hard difficulty
- **Quick Recipes**: Show only recipes under 30 minutes

### Sort Buttons
- **Name (A-Z)**: Sort recipes alphabetically by title
- **Time (Fastest First)**: Sort recipes by cooking time (shortest first)
- **Default Order**: Return to original recipe order

### Active State Indicators
- Buttons highlight when active
- Visual feedback shows the current filter/sort selection
- Smooth transitions and hover effects

## 🏗️ Architecture

### Separation of Concerns

```
├── Recipe Data
├── State Management
├── DOM References
├── Pure Filter Functions
├── Pure Sort Functions
├── Render Functions
├── Event Handlers
└── Initialization
```

## 💡 Functional Programming Concepts

### 1. Pure Functions
All filtering and sorting functions are pure:
- ✅ Always return the same output for the same input
- ✅ No side effects (don't modify external variables)
- ✅ Don't mutate input arrays (use spread operator `[...]`)

**Example:**
```javascript
// Pure function - creates new array
const filterByDifficulty = (recipes, difficulty) => {
    return recipes.filter(recipe => recipe.difficulty === difficulty);
};
```

### 2. Higher-Order Functions
Functions that work with other functions:
- `applyFilter()` - Takes recipes and filter type, returns filtered array
- `applySort()` - Takes recipes and sort type, returns sorted array
- `Array.map()`, `Array.filter()`, `Array.sort()` - Built-in HOFs

### 3. First-Class Functions
Functions are treated as values:
- Passed as arguments to event listeners
- Stored in variables
- Returned from functions

**Example:**
```javascript
// Functions passed to forEach
filterButtons.forEach(btn => {
    btn.addEventListener('click', handleFilterClick);
});
```

### 4. Immutability
Data is never modified in place:
```javascript
// Instead of mutating original array:
// recipes.sort((a, b) => a.time - b.time);

// We create a copy first:
const sortByTime = (recipes) => {
    return [...recipes].sort((a, b) => a.time - b.time);
};
```

### 5. Functional Pipeline
The `updateDisplay()` function chains operations:
```
Original Recipes → Filter → Sort → Render to Screen
```

## 📁 File Structure

```
recipejs-functional-cooking/
├── index.html           # HTML structure with controls
├── style.css            # Styling for buttons and recipe cards
├── app.js              # All JavaScript logic
└── README.md           # This file
```

## 📝 Core Functions

### Filter Functions
- `filterByDifficulty(recipes, difficulty)` - Filter by difficulty level
- `filterByTime(recipes, maxTime)` - Filter by maximum time
- `applyFilter(recipes, filterType)` - Main filter orchestrator

### Sort Functions
- `sortByName(recipes)` - Sort alphabetically
- `sortByTime(recipes)` - Sort by cooking time
- `applySort(recipes, sortType)` - Main sort orchestrator

### Render Functions
- `createRecipeCard(recipe)` - Generate HTML for one recipe
- `renderRecipes(recipesToRender)` - Render array of recipes
- `updateDisplay()` - Main orchestration function

### Event Functions
- `handleFilterClick(event)` - Filter button click handler
- `handleSortClick(event)` - Sort button click handler
- `updateActiveButtons()` - Update button visual states
- `setupEventListeners()` - Attach event listeners

## 🚀 Usage

### Local Development
1. Clone the repository
2. Open `index.html` in a web browser
3. Click filter and sort buttons to explore recipes

### View Console Output
Open DevTools (F12) → Console tab to see:
- Initialization messages
- Filter/sort change logs
- Recipe count updates

**Example console output:**
```
✅ Event listeners attached!
Displaying 8 recipes (Filter: all, Sort: none)
Filter changed to: easy
Displaying 3 recipes (Filter: easy, Sort: time)
```

## 📊 Recipe Data

The app includes 8 sample recipes:

| Recipe | Difficulty | Time | Status |
|--------|-----------|------|--------|
| Avocado Toast | Easy | 10m | ⚡ Quick |
| Vegetable Stir Fry | Easy | 15m | ⚡ Quick |
| Classic Pasta Carbonara | Easy | 20m | ⚡ Quick |
| Chocolate Brownies | Easy | 35m | - |
| Homemade Pizza | Medium | 45m | - |
| Thai Green Curry | Medium | 40m | - |
| Oysters Rockefeller | Hard | 50m | - |
| Beef Wellington | Hard | 120m | - |

## 🧪 Testing

### Functional Tests
1. ✅ Initial page load displays all 8 recipes
2. ✅ Filter buttons work independently
3. ✅ Sort buttons work independently
4. ✅ Filter + Sort combinations work correctly
5. ✅ Active button states update visually
6. ✅ Button hover/click animations work

### Edge Cases
- Clicking same filter twice maintains state
- Switching filters updates display instantly
- Sorting works with filtered results
- Changing sort doesn't affect filter

## 🎨 Styling

### Color Scheme
- **Primary**: `#667eea` (Purple)
- **Secondary**: `#764ba2` (Dark Purple)
- **Success**: `#10b981` (Green - Easy)
- **Warning**: `#f59e0b` (Orange - Medium)
- **Danger**: `#ef4444` (Red - Hard)

### Responsive Design
- ✅ Desktop: Multi-column grid layout
- ✅ Tablet: Adjusted button layout
- ✅ Mobile: Single column, full-width buttons

## 📚 Learning Outcomes

By studying this code, you'll understand:
- ✅ Pure functions and why they matter
- ✅ Higher-order functions and their power
- ✅ Immutable data transformations
- ✅ Functional composition
- ✅ Event handling in JavaScript
- ✅ DOM manipulation patterns
- ✅ Separation of concerns in code organization

## 🔗 Branch Information

**Branch Name:** `feature/filter-sort`

This branch contains:
- Complete filter and sort implementation
- Pure functional programming patterns
- Full interactive UI with state management
- Comprehensive documentation

## 💬 Comments in Code

The code includes JSDoc comments explaining:
- Function purpose and behavior
- Parameters and return types
- Functional programming principles
- Implementation details

## 🎓 Key Concepts Demonstrated

1. **Functional Purity** - Functions with no side effects
2. **Data Immutability** - Creating new arrays instead of modifying originals
3. **Higher-Order Functions** - Functions that work with other functions
4. **Composition** - Combining simple functions into complex operations
5. **Event-Driven Architecture** - Responding to user interactions
6. **State Management** - Tracking application state
7. **Separation of Concerns** - Organizing code into logical sections

## 🚀 Future Enhancements

Potential improvements:
- Search functionality
- Favorite recipes toggle
- Recipe ratings
- Nutritional information
- Multiple sort + filter combinations (multi-select)
- Local storage to save preferences
- Recipe detail modal
- Ingredients export feature

---

**Created with ❤️ for learning functional programming through practical application**
