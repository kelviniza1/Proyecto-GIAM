import { Navigate, Route, Routes } from "react-router";
import Inicio from "./components/modules/Inicio/Inicio";
import Programas from "./components/modules/Programas/Programas";
import Blog from "./components/modules/Blog/Blog";

const App = () => <Routes>
  <Route path="/" element={<Inicio />} />
  <Route path="/programas" element={<Programas />} />
  <Route path="/blog" element={<Blog />} />
  <Route path="*" element={<Navigate to="/" replace />} />
</Routes>;
export default App;
