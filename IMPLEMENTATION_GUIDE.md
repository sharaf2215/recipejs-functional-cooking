# RecipeJS - Expandable Steps & Ingredients Feature Implementation

## ✅ Implementation Complete

This document describes the implementation of expandable steps and ingredients with IIFE module pattern, recursion for nested steps, and event delegation.

---

## 📋 Features Implemented

### 1. **Toggle Buttons on Each Card**
- "📋 Show Steps" button - expands to reveal cooking instructions
- "🥗 Show Ingredients" button - shows ingredient list
- Buttons dynamically update text between Show/Hide states

### 2. **Expandable Sections**
- **Steps container** - Hidden by default, expands on button click
- **Ingredients container** - Hidden by default, expands on button click
- Smooth animations and visual transitions
- Multiple sections can be open simultaneously

### 3. **Nested Steps with Recursion**
- Supports unlimited nesting levels of substeps
- Recursive `renderSteps()` function handles any depth
- Visual differentiation between nesting levels:
  - Level 0: Numbered steps (blue circles)
  - Level 1+: Indented with arrows (→)
  - Deep nesting: Diamond bullets (◇)

### 4. **IIFE Module Pattern**
- Entire app wrapped in Immediately Invoked Function Expression
- Private variables and functions encapsulated
- Controlled public API through return object
- Prevents global namespace pollution

### 5. **Event Delegation**
- One event listener on parent container handles all toggle buttons
- Works efficiently for dynamically created elements
- More performant than individual listeners

---

## 🏗️ Architecture

### Files Created

#### `index.html`
- Semantic HTML structure
- Filter and sort controls
- Recipe container for dynamic card insertion
- Links to CSS and JavaScript

#### `style.css`
- Modern gradient background
- Card-based layout with responsive grid
- Expandable section styling with smooth animations
- Numbered step styling with counter-reset CSS
- Nested substep styling with indentation and visual hierarchy
- Responsive design for mobile devices
- 1200px max-width for optimal content display

#### `app.js`
- **IIFE Structure**: Wraps entire application for encapsulation
- **Data Layer**: 8 complete recipes with ingredients and nested steps
- **Recursive Function**: `renderSteps()` handles unlimited nesting
- **Event Handlers**: Filter, sort, and toggle functionality
- **Public API**: Only `init()`, `updateDisplay()`, and debug methods exposed

---

## 🔄 Code Structure: IIFE Pattern

```javascript
const RecipeApp = (() => {
    
    // ============================================
    // PRIVATE: EVERYTHING HERE IS INTERNAL
    // ============================================
    
    const recipes = [...];           // Private data
    let currentFilter = 'all';        // Private state
    
    const renderSteps = (steps) => {...};    // Private function
    const handleToggleClick = (e) => {...};  // Private function
    
    const init = () => {...};         // Initialization
    
    // ============================================
    // PUBLIC: RETURN OBJECT EXPOSES API
    // ============================================
    
    return {
        init: init,                   // PUBLIC
        updateDisplay: updateDisplay  // PUBLIC
    };
    
})();

// Usage
RecipeApp.init();  // ✓ Works
RecipeApp.recipes;  // ✗ undefined (private!)
```

**Why IIFE?**
- Encapsulation: Private scope prevents external access
- No global pollution: Only `RecipeApp` is global
- Module pattern: Professional code organization
- Prevents variable name collisions

---

## 🔁 Recursion in Action

### Recursive Function: `renderSteps()`

```javascript
const renderSteps = (steps, level = 0) => {
    const listClass = level === 0 ? 'steps-list' : 'substeps-list';
    let html = `<ol class="${listClass}">`;
    
    steps.forEach(step => {
        if (typeof step === 'string') {
            // Base case: simple step
            html += `<li>${step}</li>`;
        } else if (step.substeps) {
            // Recursive case: nested step
            html += `<li>`;
            html += step.text;
            html += renderSteps(step.substeps, level + 1);  // RECURSION!
            html += `</li>`;
        }
    });
    
    html += `</ol>`;
    return html;
};
```

### Example: Nested Steps Structure

```javascript
steps: [
    "Boil water",                    // Simple step
    {
        text: "Make sauce",          // Nested step
        substeps: [
            "Heat oil",              // Sub-step
            "Add garlic",            // Sub-step
            {
                text: "Mix spices",  // Deep nesting
                substeps: [
                    "Grind cumin",
                    "Add chili"
                ]
            }
        ]
    }
]
```

**How recursion works:**
1. Function encounters "Make sauce" (object with substeps)
2. Renders `<li>Make sauce`
3. Calls itself again: `renderSteps(substeps, level + 1)`
4. New call finds "Heat oil" (string) → renders as `<li>`
5. New call finds "Mix spices" (object) → recursion again!
6. Process continues until all substeps are rendered

**Output:**
```
1. Boil water
2. Make sauce
   → Heat oil
   → Add garlic
      ◇ Mix spices
         ◇ Grind cumin
         ◇ Add chili
```

---

## 🎯 Event Delegation

### How It Works

```javascript
// ❌ BAD: Individual listeners (doesn't work for dynamic elements)
document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', handleToggleClick);
});

// ✅ GOOD: Event delegation (works for all current and future buttons)
recipeContainer.addEventListener('click', (event) => {
    if (event.target.classList.contains('toggle-btn')) {
        handleToggleClick(event);
    }
});
```

### Benefits
- **Efficiency**: One listener instead of many
- **Dynamic**: Works with newly created buttons
- **Performance**: Less memory usage
- **Simplicity**: Easier to manage

### Implementation in RecipeApp

```javascript
const handleToggleClick = (event) => {
    // Step 1: Check if clicked element is a toggle button
    if (!event.target.classList.contains('toggle-btn')) {
        return;
    }
    
    // Step 2: Extract data from button
    const button = event.target;
    const recipeId = button.dataset.recipeId;
    const toggleType = button.dataset.toggle;
    
    // Step 3: Find corresponding container
    const containerClass = toggleType === 'steps' 
        ? 'steps-container' 
        : 'ingredients-container';
    const container = document.querySelector(
        `.${containerClass}[data-recipe-id="${recipeId}"]`
    );
    
    // Step 4: Toggle visibility
    if (container) {
        container.classList.toggle('visible');
        
        // Step 5: Update button text
        const isVisible = container.classList.contains('visible');
        button.textContent = isVisible 
            ? `📋 Hide ${toggleType === 'steps' ? 'Steps' : 'Ingredients'}`
            : `📋 Show ${toggleType === 'steps' ? 'Steps' : 'Ingredients'}`;
    }
};

// Single listener on parent (event delegation)
recipeContainer.addEventListener('click', handleToggleClick);
```

---

## 📦 Recipe Data Structure

Each recipe includes:

```javascript
{
    id: 1,                           // Unique identifier
    title: "Recipe Name",            // Display title
    time: 25,                        // Cooking time in minutes
    difficulty: "easy|medium|hard",  // Difficulty level
    description: "...",              // Short description
    category: "pasta|pizza|etc",     // Recipe category
    ingredients: [                   // Array of ingredients
        "Ingredient 1",
        "Ingredient 2"
    ],
    steps: [                         // Can be strings or nested objects
        "Simple step as string",
        {
            text: "Step with substeps",
            substeps: [
                "Sub-step 1",
                "Sub-step 2",
                {
                    text: "Deeply nested",
                    substeps: ["Deep step 1", "Deep step 2"]
                }
            ]
        }
    ]
}
```

---

## 🎨 CSS Classes & States

### Hidden/Visible States

```css
/* Default: hidden */
.steps-container {
    display: none;
}

/* When visible class is added */
.steps-container.visible {
    display: block;
}
```

### Toggle Functionality in JavaScript

```javascript
// Toggle between visible and hidden
container.classList.toggle('visible');

// Check if visible
const isVisible = container.classList.contains('visible');

// Manually control
container.classList.add('visible');      // Show
container.classList.remove('visible');   // Hide
```

---

## 🎯 Recipes Included

1. **Classic Spaghetti Carbonara** (Easy) - 2 nesting levels
2. **Margherita Pizza** (Medium) - 1 nesting level
3. **Thai Green Curry** (Medium) - 1 nesting level
4. **Chocolate Lava Cake** (Hard) - 3 nesting levels
5. **Quinoa Buddha Bowl** (Easy) - 2 nesting levels
6. **Beef Tacos** (Easy) - No nesting
7. **Salmon en Papillote** (Hard) - 2 nesting levels
8. **Vegetable Stir-Fry** (Easy) - No nesting

---

## 🚀 Usage

### Initialization

```javascript
// App initializes automatically on DOM load
RecipeApp.init();

// Or manually:
document.addEventListener('DOMContentLoaded', () => {
    RecipeApp.init();
});
```

### Public API

```javascript
// Initialize the app
RecipeApp.init();

// Update display (called by filter/sort handlers)
RecipeApp.updateDisplay();

// Debug: Get all recipes
const allRecipes = RecipeApp.getRecipes();

// Debug: Get displayed recipes
const displayed = RecipeApp.getDisplayedRecipes();
```

---

## ✨ Key Features

### Visual Design
- Gradient purple background (modern look)
- Card-based layout with hover effects
- Smooth animations and transitions
- Color-coded difficulty levels
- Numbered steps with CSS counters
- Nested step indentation with visual hierarchy

### Functionality
- **Filter by difficulty**: All, Easy, Medium, Hard
- **Sort options**: Default, Name (A-Z), Time (Quick First)
- **Toggle buttons**: Show/Hide Steps and Ingredients
- **Nested steps**: Unlimited depth with recursion
- **Responsive**: Mobile, tablet, and desktop layouts

### Code Quality
- IIFE for encapsulation
- Private/public API separation
- Recursive function for flexibility
- Event delegation for efficiency
- Comprehensive comments and documentation
- Console logging for debugging

---

## 📱 Responsive Breakpoints

- **Desktop**: Full grid layout with multiple columns
- **Tablet (≤768px)**: Single column layout
- **Mobile (≤480px)**: Optimized small screen layout

---

## 🔍 Testing Checklist

- [x] All recipe cards display correctly
- [x] Toggle buttons appear on each card
- [x] Ingredients section expands/collapses
- [x] Steps section expands/collapses
- [x] Button text updates dynamically
- [x] Nested steps display with proper indentation
- [x] Multiple sections can be open simultaneously
- [x] Filter buttons work correctly
- [x] Sort buttons work correctly
- [x] Open sections stay open after filtering/sorting
- [x] No console errors
- [x] IIFE encapsulation prevents global pollution
- [x] Event delegation works for all buttons

---

## 🎓 Learning Concepts Demonstrated

### 1. IIFE (Immediately Invoked Function Expression)
- Creates private scope
- Prevents global namespace pollution
- Implements module pattern
- Controls public API

### 2. Recursion
- Handles nested data structures
- Base case: simple strings
- Recursive case: objects with substeps
- Flexible depth handling

### 3. Event Delegation
- Efficient event handling
- Works with dynamic elements
- Single listener on parent
- Event target checking

### 4. Functional Programming
- Pure functions for transforms
- Immutability with spread operator
- Filter and map operations
- Function composition

### 5. DOM Manipulation
- Dynamic element creation
- CSS class toggling
- Data attributes
- querySelector methods

---

## 📝 Branch Information

**Branch Name**: `feature/expandable-steps-ingredients`

**Git Commit**: feat: Add expandable steps/ingredients with IIFE, recursion, and event delegation

**Push Command Used**:
```bash
git push -u origin feature/expandable-steps-ingredients
```

**Create Pull Request**: Visit the GitHub repository and create a PR from `feature/expandable-steps-ingredients` to `main`

---

## 📞 Support

For questions or issues:
1. Check the browser console for debug messages
2. Verify all files are loaded (index.html, style.css, app.js)
3. Use browser DevTools to inspect elements
4. Test in modern browsers (Chrome, Firefox, Safari, Edge)

---

**Implementation Date**: February 2026  
**Status**: ✅ Complete and ready for testing
