interface IRecipe {
  id: number;
  slug: string;
  title: string;
  thumbnail: string;
  difficulty: string;
  author: string
  description: string
  instructions: [{string}]
  ingredients: [{
    name: string;
    id: number;
    quantity: number | string;
    unit: string
  }]

}

export default IRecipe;