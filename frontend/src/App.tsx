import axios from "axios";
import { useEffect, useState } from "react";
import type IRecipe from "./@types/recipe";
import Header from "./components/header/Header";
import Hero from "./components/hero/hero";
import Sidebar from "./components/sidebar/Sidebar";
import "./App.css";


function App() {
	const [recipes, setRecipes] = useState<IRecipe[]>([]);

	useEffect(() => {
		async function getRecipes() {
			
			try {
				const response = await axios.get<IRecipe[]>("http://localhost:3000/api/recipes");

				setRecipes(response.data);

			} catch (error) {
				console.error("Erreur chargement des recettes :", error);
			}
		}

		getRecipes();
	}, []);

	console.log("recipes :", recipes);


	return (
		<div className="app">
			<Header />
			<Hero recipes={recipes} />
			<Sidebar recipes={recipes}/>
		</div>
	);
}

export default App;
