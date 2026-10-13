import { Route, Routes } from "react-router";
import RecipePage from "./components/instructions/RecipePage";
import axios from "axios";
import { useEffect, useState } from "react";
import type Recipe from "./@types/recipe";
import Header from "./components/header/Header";
import Hero from "./components/hero/hero";
import Sidebar from "./components/sidebar/Sidebar";
import "./App.css";


function App() {
	const [recipes, setRecipes] = useState<Recipe[]>([]);

	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		async function getRecipes() {
			setIsLoading(true);

			try {
				const response = await axios.get<Recipe[]>("http://localhost:3000/api/recipes");

				setRecipes(response.data);

			} catch (error) {
				console.error("Erreur chargement des recettes :", error);
			} finally {
				setIsLoading(false);
			}	
		}

		getRecipes();
	}, []);

	return (
		<div className="app">
			<Routes>
				<Route path="/recipes/:slug" element={<RecipePage recipes={recipes} />} />
				<Route path="/recipes/:id" element={<RecipePage recipes={recipes} />} />
			</Routes>
			<Header />
		
			<Sidebar recipes={recipes} />
		</div>
	);
}

export default App;
