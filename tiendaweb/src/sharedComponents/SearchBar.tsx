import { useState, useEffect, type KeyboardEvent } from "react";

interface Props {
    placeHolder: string;
    onQuery: (query: string) => void;
}

export const SearchBar = ({ placeHolder, onQuery }: Props) => {
  const [query, setQuery] = useState('');

  // Efecto que se ejecuta cada vez que cambia 'query' (al escribir)
  useEffect(() => {
    // Esperamos solo 300ms después de que dejes de escribir
    const timeOutId = setTimeout(() => {
      onQuery(query);
    }, 300); // <--- CAMBIO AQUÍ: de 2000 a 300

    return () => {
      clearTimeout(timeOutId);
    }
  }, [query, onQuery]);

  const handleSearch = () => {
    onQuery(query);    
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      if(event.key === 'Enter'){
          handleSearch();
      }
  }

  return (    
    <div className="search-container" style={{display: 'flex', gap: '5px'}}>        
        <input 
          type="text" 
          placeholder={placeHolder} 
          value={query}
          onChange={(event) => setQuery(event.target.value)} 
          onKeyDown={handleKeyDown}
          style={{ padding: '8px', borderRadius: '5px', border: '1px solid #ccc', color: '#000' }}
        />
        {/* El botón sigue siendo útil para forzar la búsqueda, pero ya no es obligatorio */}
        <button onClick={handleSearch} style={{ padding: '8px 15px', cursor: 'pointer' }}>
          Buscar
        </button>
    </div>
  )
}