import { Navigate, Route, Routes } from "react-router";
import Inicio from "./components/modules/Inicio/Inicio";
import SiteLayout from "./components/layout/SiteLayout";
import Donaciones from "./components/modules/Donaciones/Donaciones";
import FormularioDonacion from "./components/modules/Donaciones/FormularioDonacion";

const App = () => {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/donaciones" element={<Donaciones />} />
        <Route path="/formulario-donacion" element={<FormularioDonacion />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};

export default App;
