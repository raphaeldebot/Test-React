import { Link, NavLink, useNavigate } from 'react-router-dom';
import MesRoutes from '../MesRoutes';
import Accueil from '../pages/Accueil';

function Menu() {
  const navigate = useNavigate();
  return (
    <nav>
      <Link to="/">Accueil</Link>

      <NavLink to="/Apropos">A propos</NavLink>

      <Link to="/Contact">Contact</Link>

      <Link to="/Services">Services</Link>

      <button onClick={() => navigate("/")}>
        Accueil
      </button>

      <button onClick={() => navigate(-1)}>
        Retour
      </button>
    </nav>

  );
}

export default Menu;