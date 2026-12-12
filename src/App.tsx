import { Navigate, Route, Routes } from "react-router";
import Contacto from "./components/modules/Contacto/Contacto";
import Inicio from "./components/modules/Inicio/Inicio";
import Informacion from "./components/modules/Informacion/Informacion";
import PreguntasFrecuentes from "./components/modules/PreguntasFrecuentes/PreguntasFrecuentes";
import Programas from "./components/modules/Programas/Programas";
import Blog from "./components/modules/Blog/Blog";
import Eventos from "./components/modules/Eventos/Eventos";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/informacion" element={<Informacion />} />
      <Route path="/preguntas-frecuentes" element={<PreguntasFrecuentes />} />
      <Route path="/eventos" element={<Eventos />} />
      <Route path="/programas" element={<Programas />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/contacto" element={<Contacto />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
