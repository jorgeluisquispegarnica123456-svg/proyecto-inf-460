import React from 'react';
import { Link } from 'react-router-dom';
import { useConfig } from '../context/ConfigContext';
import './Navbar.css';

export const Navbar: React.FC = () => {
  const { theme, setTheme, size, setSize, idioma, setIdioma } = useConfig();

  // Diccionario con traducciones para cumplir los requisitos de idioma de las nuevas rutas
  const t = {
    es: { 
      inicio: 'Inicio', nosotros: 'Nosotros', galeria: 'Galería', contacto: 'Contacto',
      servicios: 'Servicios', proyectos: 'Proyectos', blog: 'Blog', faq: 'FAQ',
      terminos: 'Términos', privacidad: 'Privacidad',
      claro: 'Tema Claro', oscuro: 'Tema Oscuro', calido: 'Tema Cálido' 
    },
    en: { 
      inicio: 'Home', nosotros: 'About Us', galeria: 'Gallery', contacto: 'Contact',
      servicios: 'Services', proyectos: 'Projects', blog: 'Blog', faq: 'FAQ',
      terminos: 'Terms', privacidad: 'Privacy',
      claro: 'Light Theme', oscuro: 'Dark Theme', calido: 'Warm Theme' 
    }
  }[idioma];

  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link to="/">{t.inicio}</Link>
        <Link to="/nosotros">{t.nosotros}</Link>
        <Link to="/galeria">{t.galeria}</Link>
        <Link to="/contacto">{t.contacto}</Link>
        
        {/* Aquí vinculamos las páginas restantes del 5 al 10 */}
        <Link to="/servicios">{t.servicios}</Link>
        <Link to="/proyectos">{t.proyectos}</Link>
        <Link to="/blog">{t.blog}</Link>
        <Link to="/faq">{t.faq}</Link>
        <Link to="/terminos">{t.terminos}</Link>
        <Link to="/privacidad">{t.privacidad}</Link>
      </div>

      <div className="nav-controls">
        {/* Cambiar Idioma */}
        <select value={idioma} onChange={(e) => setIdioma(e.target.value as any)}>
          <option value="es">Español</option>
          <option value="en">English</option>
        </select>

        {/* Cambiar Tamaños de Letra */}
        <select value={size} onChange={(e) => setSize(e.target.value as any)}>
          <option value="pequeno">Pequeño</option>
          <option value="medio">Medio</option>
          <option value="normal">Normal</option>
          <option value="grande">Grande</option>
          <option value="extragrande">Extra Grande</option>
        </select>

        {/* Cambiar Combinación de Colores */}
        <select value={theme} onChange={(e) => setTheme(e.target.value as any)}>
          <option value="claro">{t.claro}</option>
          <option value="oscuro">{t.oscuro}</option>
          <option value="calido">{t.calido}</option>
        </select>
      </div>
    </nav>
  );
};