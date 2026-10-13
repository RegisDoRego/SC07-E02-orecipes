import { Link } from 'react-router-dom';

function Sidebar() {

    return(
        
        <nav className="sidebar">
            <h3>Accueil</h3>
            <ul>
                <li>Cookies au beurre de cacachuète</li>
                <li>Macaron framboisier</li>
                <li>Tarte au citron meringué</li>
                <li>Amandier</li>
                <li>Fondant au chocolat sans gluten</li>
                <li>Tarte banoffee</li>
            </ul>
        </nav>
    );
}

export default Sidebar;