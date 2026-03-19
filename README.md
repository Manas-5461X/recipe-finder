# 🍲 Recipe Finder (React App)

A modern **Recipe Finder Web App** built with **React.js** that allows users to search recipes, view detailed cooking instructions, filter vegetarian meals, and save favorite recipes.

The app uses the **TheMealDB API** to fetch real recipe data and provides a clean, interactive UI.

---

# 🚀 Features

### 🔎 Search Recipes

Users can search recipes by name using the search bar.

### 📖 View Recipe Details

Click **View Recipe** to open a modal that shows:

* Ingredients list
* Step-by-step cooking instructions
* Cooking video (if available)

### ❤️ Favorites System

Users can save recipes to **Favorites**.

Features:

* Add/remove favorites
* Favorites stored in **localStorage**
* Favorites persist after page refresh

### 🌱 Veg Only Filter

Users can filter recipes to show **only vegetarian meals**.

### 📭 Empty State Messages

Instead of blank screens, the app shows messages like:

* “No recipe found”
* “No vegetarian recipes found”
* “No favorite recipes yet”

### 🎨 Modern UI

* Neo-brutalist design
* Interactive buttons
* Card layout for recipes
* Modal for recipe details

---

# 🛠 Technologies Used

* **React.js**
* **JavaScript (ES6+)**
* **HTML5**
* **CSS3**
* **TheMealDB API**
* **LocalStorage**

---

# ⚛️ React Concepts Used

## 1️⃣ useState

Used for managing application state.

Examples:

* Recipe data
* Search input
* Favorites list
* Veg filter toggle
* Selected recipe modal

Example:

```javascript
const [recipes, setRecipes] = useState([]);
const [favorites, setFavorites] = useState([]);
const [vegOnly, setVegOnly] = useState(false);
```

---

## 2️⃣ useEffect

Used for side effects such as:

### Fetching API Data

Recipes are loaded when the app starts.

```javascript
useEffect(() => {
  fetchRecipes("rice");
}, []);
```

### Saving Favorites

Favorites are stored in **localStorage** whenever they change.

```javascript
useEffect(() => {
  localStorage.setItem("favorites", JSON.stringify(favorites));
}, [favorites]);
```

---

## 3️⃣ Component Based Architecture

The app is divided into reusable components.

### App.jsx

Main component that controls:

* state
* filtering
* API calls
* layout

### RecipeCard.jsx

Displays each recipe card with:

* image
* title
* buttons

### RecipeModal.jsx

Shows detailed recipe information.

---

## 4️⃣ Conditional Rendering

Used to show different UI states.

Examples:

```javascript
{favorites.length === 0 && (
  <p>No favorite recipes yet</p>
)}
```

Also used for:

* empty search results
* veg filter results
* modal display

---

## 5️⃣ Event Handling

React event handlers manage user interactions.

Examples:

```javascript
onClick={() => setVegOnly(!vegOnly)}
onSubmit={handleSearch}
```

---

## 6️⃣ Array Methods

Used to manipulate data.

### map()

Render recipe cards

```javascript
recipes.map(recipe => (
  <RecipeCard key={recipe.idMeal} recipe={recipe} />
))
```

### filter()

Filter vegetarian recipes

```javascript
recipes.filter(recipe =>
  recipe.strCategory.includes("Vegetarian")
)
```

### find()

Check if recipe already exists in favorites.

---

# 📂 Project Structure

```
recipe-finder
│
├── src
│   ├── components
│   │   ├── RecipeCard.jsx
│   │   ├── RecipeModal.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│
├── public
│
└── package.json
```

---

# 🌐 API Used

### TheMealDB

https://www.themealdb.com/api.php

Example endpoint:

```
https://www.themealdb.com/api/json/v1/1/search.php?s=rice
```

---

# 💾 Local Storage

Favorites are saved using:

```javascript
localStorage.setItem("favorites", JSON.stringify(favorites));
```

This allows favorites to persist after page reload.

---

# ▶️ How to Run the Project

### 1️⃣ Clone the repository

```
git clone https://github.com/yourusername/recipe-finder.git
```

### 2️⃣ Install dependencies

```
npm install
```

### 3️⃣ Run development server

```
npm run dev
```

The app will run at:

```
http://localhost:5173
```

---

# 📱 Future Improvements

Possible improvements:

* Veg / Non-Veg badges on recipes
* Loading spinner for API requests
* Responsive mobile layout
* Recipe category filter
* Dark mode
* Pagination for recipes

---

# 👨‍💻 Author

Built with React for learning **modern frontend development**.

---

# ⭐ If you like this project

Give it a ⭐ on GitHub!
