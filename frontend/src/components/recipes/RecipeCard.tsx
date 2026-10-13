import type IRecipe from "../../@types/recipe";
import { Link } from "react-router";

interface RecipeCardProps {
    recipe: IRecipe;
}

function RecipeCard({ recipe }: RecipeCardProps) { 
    return (
        <div className="recipe-card">
            <img src={recipe.thumbnail} alt={recipe.title} />
            <h2>{recipe.title}</h2>
            <p>Difficulté: {recipe.difficulty}</p>
            <Link to={`/recipes/${recipe.slug}`}>Voir la recette</Link>
        </div>
    );
}

export default RecipeCard;