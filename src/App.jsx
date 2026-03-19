import { useState, useEffect } from "react";
import RecipeCard from "./components/RecipeCard";
import RecipeModal from "./components/RecipeModal";
import "./App.css";

function App() {

  const [recipes, setRecipes] = useState([]);
  const [vegOnly, setVegOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [searched, setSearched] = useState(false);
  const [view, setView] = useState("all");

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  /* FETCH RECIPES */

  const fetchRecipes = async (query) => {

    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );

    const data = await res.json();

    setRecipes(data.meals || []);
  };


  /* INITIAL LOAD */

  useEffect(() => {

    const fetchInitialRecipes = async () => {
      await fetchRecipes("rice");
    };

    fetchInitialRecipes();

  }, []);


  /* SAVE FAVORITES */

  useEffect(() => {

    localStorage.setItem("favorites", JSON.stringify(favorites));

  }, [favorites]);


  /* SEARCH */

  const handleSearch = (e) => {

    e.preventDefault();

    if (!search.trim()) return;

    setSearched(true);

    fetchRecipes(search);

    setView("all");

    setVegOnly(false);
  };


  /* FAVORITE TOGGLE */

  const toggleFavorite = (recipe) => {

    const exists = favorites.find(r => r.idMeal === recipe.idMeal);

    if (exists) {
      setFavorites(favorites.filter(r => r.idMeal !== recipe.idMeal));
    } else {
      setFavorites([...favorites, recipe]);
    }
  };


  /* DETERMINE DISPLAYED RECIPES */

  let displayedRecipes = view === "favorites" ? favorites : recipes;

  if (vegOnly) {
    displayedRecipes = displayedRecipes.filter(recipe =>
      recipe.strCategory?.toLowerCase().includes("vegetarian") ||
      recipe.strCategory?.toLowerCase().includes("vegan")
    );
  }


  return (

    <div className="container">

      <h1>🍲 Recipe Finder</h1>


      {/* SEARCH */}

      <form className="searchBox" onSubmit={handleSearch}>

        <input
          placeholder="Search recipe..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setSearched(false);
          }}
        />

        <button type="submit">
          Search
        </button>

      </form>


      {/* FAVORITE COUNT */}

      <p className="favCount">
        ❤️ Favorites: {favorites.length}
      </p>


      {/* FILTER BUTTONS */}

      <div className="viewToggle">

        <button
          className={!vegOnly && view === "all" ? "activeBtn" : ""}
          onClick={() => {
            setView("all");
            setVegOnly(false);
          }}
        >
          All Recipes
        </button>


        <button
          className={vegOnly ? "activeBtn" : ""}
          onClick={() => {
            setVegOnly(!vegOnly);
            setView("all");
          }}
        >
          🌱 Veg Only
        </button>


        <button
          className={view === "favorites" ? "activeBtn" : ""}
          onClick={() => {
            setView("favorites");
            setVegOnly(false);
          }}
        >
          Favorites
        </button>

      </div>


      {/* EMPTY STATES */}


      {view === "favorites" && favorites.length === 0 && (

        <p className="noResults">
          ❤️ You haven't added any favorite recipes yet.
        </p>

      )}


      {vegOnly && displayedRecipes.length === 0 && view === "all" && (

        <p className="noResults">
          🌱 No vegetarian recipes found.
        </p>

      )}


      {searched && recipes.length === 0 && view === "all" && !vegOnly && (

        <p className="noResults">
          No recipe found for "{search}"
        </p>

      )}


      {/* RECIPE GRID */}

      {displayedRecipes.length > 0 && (

        <div className="grid">

          {displayedRecipes.map(recipe => (

            <RecipeCard
              key={recipe.idMeal}
              recipe={recipe}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              setSelectedRecipe={setSelectedRecipe}
            />

          ))}

        </div>

      )}


      {/* MODAL */}

      {selectedRecipe && (

        <RecipeModal
          recipe={selectedRecipe}
          close={() => setSelectedRecipe(null)}
        />

      )}

    </div>

  );
}

export default App;