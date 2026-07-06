import './Equipo.css';

interface Miembro {
  nombre: string;
  cargo: string;
  imagen: string;
}

export const Equipo = () => {
  const miembros: Miembro[] = [
    { nombre: 'Jorge Quispe', cargo: 'Directora General', imagen: 'https://picsum.photos/id/64/150/150' },
    { nombre: 'Erick', cargo: 'Jefe de Tecnología', imagen: 'https://picsum.photos/id/91/150/150' },
    { nombre: 'Sofía Castro', cargo: 'Desarrolladora Senior', imagen: 'https://picsum.photos/id/342/150/150' }
  ];

  return (
    <div className="grid-equipo">
      {miembros.map((m, index) => (
        <div key={index} className="tarjeta-miembro">
          <img src={m.imagen} alt={m.nombre} className="img-miembro" />
          <h4>{m.nombre}</h4>
          <p>{m.cargo}</p>
        </div>
      ))}
    </div>
  );
};