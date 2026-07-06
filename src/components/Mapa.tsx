import './Mapa.css';

export const Mapa = () => {
  return (
    <div className="contenedor-mapa">
      <h3>Nuestra Ubicación Central</h3>
      <div className="mapa-marco">
        <iframe
          title="Ubicacion Institucional"
          src="https://maps.google.com/maps?q=Sucre,Bolivia&t=&z=15&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="350"
          style={{ border: 0, borderRadius: '8px' }}
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};