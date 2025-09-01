import './App.css';
import Navbar from './Componentes/Navbar';
import Home from './pages/Home';
import Tareas from './pages/Tareas';
import CrearTarea from './pages/CrearTarea';
import TareaDetalle from './pages/TareaDetalle';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/tareas" element={<Tareas />} />
          <Route path="/crear" element={<CrearTarea />} />
          <Route path="/tarea/:id" element={<TareaDetalle />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

