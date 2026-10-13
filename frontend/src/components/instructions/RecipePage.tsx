import type Recipe from "../../@types/recipe";
import { useParams } from "react-router";


type RecipePageProps = {
    recipes: Recipe[];
}

function RecipePage({ recipes }: RecipePageProps) {
    const { slug } = useParams();
    const recipe = recipes.find((oneRecipe) => oneRecipe.slug === slug);

    
    if (!recipe) {
        return (
            <main className="hero">
        <h1>Recette introuvable</h1>
        <p>Cette recette n'existe pas</p>
        </main>
        );
    }

    return (
        <main className="hero-recipePage">
            <img src={recipe.thumbnail} alt={recipe.title} />
            <h1>{recipe.title}</h1>
            <p>Difficulté: {recipe.difficulty}</p>
        </main>

    )
}

    export default RecipePage;