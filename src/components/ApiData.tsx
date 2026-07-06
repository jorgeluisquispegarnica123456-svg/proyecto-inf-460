import { useEffect, useState } from 'react';

interface Usuario {
  id: number;
  name: string;
  email: string;
  company: { name: string };
}

export const ApiData = () => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users?_limit=4')
      .then((res) => res.json())
      .then((data) => setUsuarios(data));
  }, []);

  return (
    <div style={{ backgroundColor: 'var(--bg-superficie)', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--borde)', marginTop: '2rem' }}>
      <h3>Personal Administrativo Oficial </h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
        {usuarios.map((u) => (
          <div key={u.id} style={{ background: 'var(--bg-principal)', padding: '1rem', borderRadius: '6px', border: '1px solid var(--borde)' }}>
            <h4 style={{ color: 'var(--primario)' }}>{u.name}</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--texto)' }}>{u.email}</p>
            <small style={{ color: 'var(--secundario)' }}>{u.company.name}</small>
          </div>
        ))}
      </div>
    </div>
  );
};