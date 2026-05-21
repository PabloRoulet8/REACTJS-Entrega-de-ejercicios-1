/*Filtro de Búsqueda en Tiempo Real*/

import { useState } from 'react';

export default function Ejercicio4() {
  const listaOriginal = ["Perro", "Gato", "Pez", "Loro", "Tortuga"]; // [cite: 39]
  const [filtro, setFiltro] = useState('');

  const listaFiltrada = listaOriginal.filter(item => 
    item.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <div>
      <h2>4. Filtro de Búsqueda</h2>
      <input 
        type="text" 
        placeholder="Buscar..." 
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
      />
      <ul>
        {listaFiltrada.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}