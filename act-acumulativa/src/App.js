import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Servicios from './Pages/Servicios';
import Blog from './Pages/Blog';
import Portafolio from './Pages/Portafolio';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <img src={logo} className="App-logo" alt="logo" />
          <nav>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li><Link to="/servicios" className="App-link">Servicios</Link></li>
              <li><Link to="/blog" className="App-link">Blog</Link></li>
              <li><Link to="/portafolio" className="App-link">Portafolio</Link></li>
            </ul>
          </nav>
        </header>

        <Routes>
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/portafolio" element={<Portafolio />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
