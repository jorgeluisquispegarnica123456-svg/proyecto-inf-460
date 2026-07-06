import './Galeria.css'; 

interface Foto {
  id: number;
  url: string;
  titulo: string;
  descripcion: string;
}

export const Galeria = () => {
  const fotos: Foto[] = [
    {
      id: 1,
      url: 'https://picsum.photos/id/101/400/300',
      titulo: 'Instalaciones Principales',
      descripcion: 'Infraestructura tecnológica de última generación y servidores centrales.'
    },
    {
      id: 2,
      url: 'https://picsum.photos/id/180/400/300',
      titulo: 'Laboratorio de Desarrollo',
      descripcion: 'Estaciones de trabajo equipadas para programación full-stack y testing.'
    },
    {
      id: 3,
      url: 'https://picsum.photos/id/20/400/300',
      titulo: 'Área de Soporte Técnico',
      descripcion: 'Centro de monitoreo y asistencia remota para plataformas institucionales.'
    }
  ];

  return (
    <div className="seccion-galeria">
      <h2>Galeria de servicios</h2>
      <p className="subtitulo-galeria">Conoce las características de nuestro entorno tecnológico</p>
      
      <div className="grid-galeria">
        {fotos.map((foto) => (
          <div key={foto.id} className="tarjeta-galeria">
            <div className="contenedor-img">
              <img src={foto.url} alt={foto.titulo} />
            </div>
            <div className="info-galeria">
              <h3>{foto.titulo}</h3>
              <p>{foto.descripcion}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};