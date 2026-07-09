import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ListaMascotas from './pages/ListaMascotas';
import DetalleMascota from './pages/DetalleMascota';
import FormularioMascota from './pages/FormularioMascota';
import './App.css';

// COMPAÑERA: define/ajusta las rutas de la app acá.
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<ListaMascotas />} />
        <Route path="/mascota/:id" element={<DetalleMascota />} />
        <Route path="/crear" element={<FormularioMascota />} />
        <Route path="/editar/:id" element={<FormularioMascota />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
