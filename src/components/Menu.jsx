import { Link, NavLink, useNavigate } from 'react-router-dom';
import MesRoutes from '../MesRoutes';
import Accueil from '../pages/Accueil';

function Menu() {
  const navigate = useNavigate();
  return (
    <nav>
      <Link to='/'>Accueil</Link>
      {/* NavLink ajoute une classe quand le lien est actif */}
      <NavLink to="./pages/Accueil">Produits</NavLink>

      <button onClick={() => navigate("./pages/Accueil")}>
        Accueil
      </button>
      <button onClick={() => navigate(-1)}>Retour</button>
      <Link to="./pages/Apropos">A propos</Link>
      <Link to="/Contact">Contact</Link>
      <Link to="/Services">Services</Link>
    </nav>

  );
}

export default Menu;