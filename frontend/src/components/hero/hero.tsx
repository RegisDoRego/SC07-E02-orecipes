import type Recipe  from "../../@types/recipe";
import RecipeCard from "../recipes/RecipeCard";


interface HeroProps {
    recipes: Recipe[];
};

function Hero({ recipes }: HeroProps) {
    return (
        <main className="hero"> 
            <h1>Les recettes oRecipes</h1> 
            <p>Voici nos {recipes.length} recettes</p>

            <div className="recipe-list">
                {recipes.map((recipe) => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
            </div>
        </main>
    );
}

export default Hero;