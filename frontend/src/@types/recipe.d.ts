
interface IIngredients {
  id: number;
  name: string;
  quantity: number | string;
  unit: string
}

interface IRecipe {
  id: number;
  slug: string;
  title: string;
  thumbnail: string;
  difficulty: string;
  author: string
  description: string
  instructions: string[]
  ingredients: IIngredients[]

}

export default IRecipe;