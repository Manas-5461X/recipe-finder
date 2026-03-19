import React from "react";

function RecipeModal({ recipe, close }) {

    const getIngredients = () => {
        const ingredients = [];

        for (let i = 1; i <= 20; i++) {
            const ingredient = recipe[`strIngredient${i}`];

            if (ingredient && ingredient.trim() !== "") {
                ingredients.push(ingredient);
            }
        }

        return ingredients;
    };

    const steps = recipe.strInstructions
        .split(". ")
        .filter(step => step.trim() !== "");

    const video =
        recipe.strYoutube &&
        recipe.strYoutube.replace("watch?v=", "embed/");

    return (

        <div className="modalOverlay">

            <div className="modal">

                <button className="closeBtn" onClick={close}>
                    ✖
                </button>

                <h2 className="dishName">{recipe.strMeal}</h2>

                <img
                    src={recipe.strMealThumb}
                    alt={recipe.strMeal}
                    className="modalImage"
                />



                {/* INGREDIENTS */}

                <h3 style={{ color: "#6E6BFF" }}>Ingredients</h3>

                <ul className="ingredients">
                    {getIngredients().map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>

                {/* INSTRUCTIONS */}

                <h3 style={{ color: "#6E6BFF" }}>Instructions</h3>


                <div className="instructionsBox">
                    <ol className="steps">

                        {steps.map((step, index) => (
                            <li key={index}>{step}</li>
                        ))}
                    </ol>
                </div>

                {/* VIDEO */}

                {video && (
                    <>
                        <h3 className="videoTitle">Cooking Video</h3>

                        <div className="videoWrapper">

                            <iframe
                                src={video}
                                title="Recipe video"
                                allowFullScreen
                            ></iframe>

                        </div>
                    </>

                )}

            </div>

        </div>
    );
}

export default RecipeModal;
