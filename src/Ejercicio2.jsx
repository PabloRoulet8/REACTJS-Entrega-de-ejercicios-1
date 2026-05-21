/*Contador de Clics*/

import { useState } from 'react';

export default function Ejercicio2() {
  const [clics, setClics] = useState(0);

  return (
    <div>
      <h2>2. Contador de Clics</h2>
      <p>Clics: {clics}</p> {/* [cite: 26, 27] */}
      <button onClick={() => setClics(clics + 1)}>Contar clics</button>
    </div>
  );
}