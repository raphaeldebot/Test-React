import { Routes, Route, Link } from 'react-router-dom';


import Accueil from './pages/Accueil'
import Apropos from './pages/Apropos';
import Contact from './pages/Contact';
import Services from './pages/Services';
import Page404 from './pages/Page404';


function MesRoutes() {

  return (
    <Routes>
      <Route path="/" element={<Accueil />} />
      <Route path="/Apropos" element={<Apropos />} />
      <Route path="/Contact" element={<Contact />} />
      <Route path="/Services" element={<Services />} />
      <Route path="*" element={<Page404 />} />
    </Routes>
  )
}
export default MesRoutes;