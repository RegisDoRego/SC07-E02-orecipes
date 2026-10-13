import type IRecipe from "../../@types/recipe";

interface RecipeCardProps {
    recipe: IRecipe;
}

function RecipeCard({ recipe }: RecipeCardProps) { 
    return (
        <div className="recipe-card">
            <img src={recipe.thumbnail} alt={recipe.title} />
            <h2>{recipe.title}</h2>
            <p>Difficulté: {recipe.difficulty}</p>
            <button type="button">Voir la recette</button>
        </div>
    );
}

export default RecipeCard;