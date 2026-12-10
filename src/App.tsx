
import { Navigate, Route, Routes } from "react-router";
import Inicio from "./components/modules/Inicio/Inicio";
import Informacion from "./components/modules/Informacion/Informacion";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/informacion" element={<Informacion />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;

