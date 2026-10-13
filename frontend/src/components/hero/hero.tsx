import RecipeCard from "../recipes/RecipeCard";

function Hero() {
    
    return(
        <main className="hero">
            <h1>Les recettes oRecipes</h1>
            <p>Voici nos 6 recettes</p>
            <RecipeCard />
        </main>
        
    )
}

export default Hero;