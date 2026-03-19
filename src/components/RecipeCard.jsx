function RecipeCard({ recipe, favorites, toggleFavorite, setSelectedRecipe }) {

  const isFav = favorites.some(r => r.idMeal === recipe.idMeal);

  return (

    <div className="card">

      <img src={recipe.strMealThumb} alt={recipe.strMeal} />

      <h3>{recipe.strMeal}</h3>

      <div className="buttons">

        <button
          className="detailsBtn"
          onClick={() => setSelectedRecipe(recipe)}
        >
          View Recipe
        </button>

        <button
          className="favBtn"
          onClick={() => toggleFavorite(recipe)}
        >
          {isFav ? "💔 Remove" : "❤️ Favorite"}
        </button>

      </div>

    </div>
  );
}

export default RecipeCard;
