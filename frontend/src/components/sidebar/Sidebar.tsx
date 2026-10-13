import { Link } from 'react-router';

interface SidebarProps {
  recipes: { id: number; title: string; slug: string }[];
};



function Sidebar({ recipes }: SidebarProps) {
  return (
    <nav className="sidebar">
      <h3>Accueil</h3>
      <ul>
        {recipes.map((recipe) => (
          <li key={recipe.id}>
            <Link to={`/recipes/${recipe.slug}`}>{recipe.title}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}


export default Sidebar;