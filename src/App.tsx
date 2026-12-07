import { Navigate, Route, Routes } from "react-router";
import Inicio from "./components/modules/Inicio/Inicio";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
