
import { Link } from 'react-router-dom';

function Page404() {
  return (
    <>
      <h1>404 - Page introuvable</h1>
      <p>Cette page n'existe pas.</p>
      <Link to="/">Retour à l'accueil</Link>
    </>
  );
}

export default Page404;
