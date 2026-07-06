// src/context/ConfigContext.tsx
import React, { createContext, useState, useEffect, useContext } from 'react';

type Tema = 'claro' | 'oscuro' | 'calido';
type Tamano = 'pequeno' | 'medio' | 'normal' | 'grande' | 'extragrande';
type Idioma = 'es' | 'en';

interface ConfigContextType {
  theme: Tema;
  size: Tamano;
  idioma: Idioma;
  setTheme: (t: Tema) => void;
  setSize: (s: Tamano) => void;
  setIdioma: (i: Idioma) => void;
}

const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

export const ConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Tema>('claro');
  const [size, setSize] = useState<Tamano>('normal');
  const [idioma, setIdioma] = useState<Idioma>('es');

  // Este efecto inyecta los atributos en el HTML para que el archivo CSS cambie los colores de forma automática
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-size', size);
  }, [theme, size]);

  return (
    <ConfigContext.Provider value={{ theme, size, idioma, setTheme, setSize, setIdioma }}>
      {children}
    </ConfigContext.Provider>
  );
};

export const useConfig = () => {
  const context = useContext(ConfigContext);
  if (!context) throw new Error('useConfig debe usarse dentro de ConfigProvider');
  return context;
};