import { Navigate, Route, Routes } from "react-router";
import Contacto from "./components/modules/Contacto/Contacto";
import Inicio from "./components/modules/Inicio/Inicio";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/contacto" element={<Contacto />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
