import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ConfigProvider } from './context/ConfigContext';
import { Navbar } from './components/Navbar';
import { FormularioListas } from './components/FormularioListas'; 
import { Equipo } from './components/Equipo';
import { Galeria } from './components/Galeria';
import { ApiData } from './components/ApiData';
import { Mapa } from './components/Mapa';

const Banner = () => (
  <div style={{ background: 'var(--primario)', color: '#fff', padding: '40px', textAlign: 'center' }}>
    <h1>BIENVENIDO A NEWTEL</h1>
  </div>
);

const Footer = () => (
  <footer style={{ padding: '20px', textAlign: 'center', background: 'var(--bg-superficie)', borderTop: '1px solid var(--borde)' }}>
    INF460 - Proyecto de Asignatura © 2026
  </footer>
);

const App: React.FC = () => {
  return (
    <ConfigProvider>
      <Router>
        <div className="layout-container">
          <Navbar />
          <Banner />
          
          <main className="main-content" style={{ padding: '20px' }}>
            <Routes>
              {/* Página 1: Index / Inicio con Formulario */}
              <Route path="/" element={
                <div>
                  <h2>Sección Especial de Información</h2>
                  <FormularioListas /> 
                </div>
              } />
              
              {/* Página 2: Nosotros con el Equipo */}
              <Route path="/nosotros" element={
                <div style={{ padding: '1rem 0' }}>
                  <h2>Sobre Nosotros</h2>
                  <p style={{ color: 'var(--texto)', marginTop: '0.5rem', lineHeight: '1.6' }}>
                    Somos una institución dedicada al desarrollo e innovación tecnológica.
                  </p>
                  <div style={{ marginTop: '2.5rem' }}>
                    <h3 style={{ color: 'var(--texto)', borderBottom: '2px solid var(--borde)', paddingBottom: '0.5rem' }}>
                      Nuestro Equipo de Trabajo
                    </h3>
                    <Equipo />
                  </div>
                </div>
              } />
              
              {/* Página 3: Galería de Fotos */}
              <Route path="/galeria" element={<Galeria />} />
              
              {/* Página 4: Contacto con la API externa y el Mapa */}
              <Route path="/contacto" element={
                <div>
                  <h2>Contacto e Información Institucional</h2>
                  <ApiData />
                  <Mapa />
                </div>
              } />

              {/* Páginas de la 5 a la 10*/}
              <Route path="/servicios" element={<div><h2>Nuestros Servicios</h2><p>Contenido en desarrollo...</p></div>} />
              <Route path="/proyectos" element={<div><h2>Proyectos Ejecutados</h2><p>Contenido en desarrollo...</p></div>} />
              <Route path="/blog" element={<div><h2>Artículos y Novedades</h2><p>Contenido en desarrollo...</p></div>} />
              <Route path="/faq" element={<div><h2>Preguntas Frecuentes</h2><p>Contenido en desarrollo...</p></div>} />
              <Route path="/terminos" element={<div><h2>Términos y Condiciones</h2><p>Contenido en desarrollo...</p></div>} />
              <Route path="/privacidad" element={<div><h2>Política de Privacidad</h2><p>Contenido en desarrollo...</p></div>} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </ConfigProvider>
  );
};

export default App;