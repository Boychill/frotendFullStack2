import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './routes/AppRoutes';
import './App.css'; // Estilos globales si los tienes

function App() {
  return (
    // El Router debe envolver a toda la aplicación
    <BrowserRouter>
      {/* Aquí pondremos el <NavBar /> más adelante */}
      
      <div className="main-container">
        <AppRoutes />
      </div>
      
      {/* Aquí podrías poner un <Footer /> */}
    </BrowserRouter>
  )
}

export default App;