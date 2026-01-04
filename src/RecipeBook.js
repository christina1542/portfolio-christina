import React, { useState } from "react";

export const RecipeBook = () => {
  const [recipeName, setRecipeName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [recipes, setRecipes] = useState([]);

  // Add Recipe
  const addRecipe = (e) => {
    e.preventDefault();

    if (!recipeName || !ingredients) {
      alert("Please fill all fields");
      return;
    }

    const newRecipe = {
      id: Date.now(),
      name: recipeName,
      ingredients: ingredients,
    };

    setRecipes([...recipes, newRecipe]);
    setRecipeName("");
    setIngredients("");
  };

  // Delete Recipe
  const deleteRecipe = (id) => {
    const updatedRecipes = recipes.filter((recipe) => recipe.id !== id);
    setRecipes(updatedRecipes);
  };

  return (
    <div className="container">
      <h1> Recipe Book</h1>

      {/* Add Recipe Form */}
      <form onSubmit={addRecipe} className="form">
        <input
          type="text"
          placeholder="Recipe Name"
          value={recipeName}
          onChange={(e) => setRecipeName(e.target.value)}
        />

        <textarea
          placeholder="Ingredients"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
        />

        <button type="submit">Add Recipe</button>
      </form>

      {/* View Recipes */}
      <h2>All Recipes</h2>

      {recipes.length === 0 && <p>No recipes added yet.</p>}

      <ul className="recipe-list">
        {recipes.map((recipe) => (
          <li key={recipe.id} className="recipe-item">
            <h3>{recipe.name}</h3>
            <p>{recipe.ingredients}</p>
            <button onClick={() => deleteRecipe(recipe.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecipeBook;
