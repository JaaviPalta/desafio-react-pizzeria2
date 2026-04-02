import './App.css';
import Navbar from './components/Navbar';
import Inicio from './pages/Inicio';
import Footer from './components/Footer';
import PaginaDeRegistro from './pages/PaginaDeRegistro';
import PaginaLogin from './pages/PaginaLogin';

function App() {
  return (
    <div>
      <Navbar />
      <PaginaDeRegistro />
      <Footer />
    </div>
  );
}

export default App;
