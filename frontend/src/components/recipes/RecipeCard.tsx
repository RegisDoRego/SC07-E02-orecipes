import { Link } from 'react-router-dom';

function RecipeCard() {

    return(
        <article className="recipecard">
            <img src="https://www.giallozafferano.fr/images/20-2085/cookies_650x433_wm.jpg" alt="cookies" />
            <h2>Cookies au beurre de cacahuète</h2>
            <p>Difficulté : Facile</p>
            <button type="button">Voir la recette</button>
        </article>
    )
}

export default RecipeCard;