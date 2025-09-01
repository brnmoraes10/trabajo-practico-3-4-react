import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <a href="/home">Inicio</a> |{' '}
      <a href="/tareas">Ver Tareas</a> |{' '}
      <a href="/crear">Crear Tarea</a>
    </nav>
  );
}

export default Navbar;