/*Contador de Palabras y Caracteres*/

import { useState } from 'react';

export default function Ejercicio8() {
  const [texto, setTexto] = useState('');

  const caracteresSinEspacios = texto.replace(/\s+/g, '').length;
  const palabras = texto.trim() === '' ? 0 : texto.trim().split(/\s+/).length;

  return (
    <div>
      <h2>8. Contador de Palabras y Caracteres</h2>
      <textarea 
        value={texto} 
        onChange={(e) => setTexto(e.target.value)} 
        rows="5" 
        cols="40"
        placeholder="Escribe aquí..."
      />
      <p>Palabras: {palabras}</p>
      <p>Caracteres (sin espacios/saltos): {caracteresSinEspacios}</p>
    </div>
  );
}