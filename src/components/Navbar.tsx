import React from 'react';
import { Link } from 'react-router-dom';
import { useConfig } from '../context/ConfigContext';
import './Navbar.css';

export const Navbar: React.FC = () => {
  const { theme, setTheme, size, setSize, idioma, setIdioma } = useConfig();
  const t = {
    es: { inicio: 'Inicio', nosotros: 'Nosotros', galeria: 'Galería', contacto: 'Contacto', claro: 'Tema Claro', oscuro: 'Tema Oscuro', calido: 'Tema Cálido' },
    en: { inicio: 'Home', nosotros: 'About Us', galeria: 'Gallery', contacto: 'Contact', claro: 'Light Theme', oscuro: 'Dark Theme', calido: 'Warm Theme' }
  }[idioma];

  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link to="/">{t.inicio}</Link>
        <Link to="/nosotros">{t.nosotros}</Link>
        <Link to="/galeria">{t.galeria}</Link>
        <Link to="/contacto">{t.contacto}</Link>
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

        {/* Cambiar Combinación de 3 Colores */}
        <select value={theme} onChange={(e) => setTheme(e.target.value as any)}>
          <option value="claro">{t.claro}</option>
          <option value="oscuro">{t.oscuro}</option>
          <option value="calido">{t.calido}</option>
        </select>
      </div>
    </nav>
  );
};