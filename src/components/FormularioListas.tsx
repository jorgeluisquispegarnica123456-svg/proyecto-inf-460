import React, { useState } from 'react';
import './FormularioListas.css'; 

interface Elemento {
  titulo: string;
  descripcion: string;
  categoria: string;
}

export const FormularioListas: React.FC = () => {
  const [lista, setLista] = useState<Elemento[]>([]);
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [categoria, setCategoria] = useState('General');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titulo || !descripcion) return;
    
    // Guardamos en la lista
    setLista([...lista, { titulo, descripcion, categoria }]);
    
    // Limpiamos los campos
    setTitulo('');
    setDescripcion('');
  };

  return (
    <div className="seccion-formulario-lista">
      {/* 1. Formulario de Información */}
      <div className="formulario-contenedor">
        <h3>Introducción de Información</h3>
        <form onSubmit={handleSubmit} className="form-proyecto">
          <input 
            type="text"
            value={titulo} 
            onChange={e => setTitulo(e.target.value)} 
            placeholder="Título o Nombre del producto/servicio" 
            required
          />
          <select value={categoria} onChange={e => setCategoria(e.target.value)}>
            <option value="General">General</option>
            <option value="Institucional">Institucional</option>
            <option value="Servicios">Servicios</option>
          </select>
          <textarea 
            value={descripcion} 
            onChange={e => setDescripcion(e.target.value)} 
            placeholder="Descripción detallada..." 
            required
          />
          <button type="submit" className="btn-guardar">Agregar a la lista</button>
        </form>
      </div>

      {/* 2. Manejo y despliegue de Listas c */}
      <div className="lista-contenedor">
        <h3>Información Complementaria Registrada</h3>
        {lista.length === 0 ? (
          <p className="lista-vacia">No hay registros aún. Usa el formulario de la izquierda.</p>
        ) : (
          <div className="lista-items">
            {lista.map((item, index) => (
              <div key={index} className="item-tarjeta">
                {/* Imagen complementaria fija o aleatoria para cumplir el requisito */}
                <img src={`https://picsum.photos/seed/${index}/120/90`} alt="Complementaria" className="item-img" />
                <div className="item-info">
                  <span className="badge">{item.categoria}</span>
                  <h4>{item.titulo}</h4>
                  <p>{item.descripcion}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};