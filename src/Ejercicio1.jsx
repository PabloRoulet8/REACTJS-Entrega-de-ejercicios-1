/*Cambiador de Color de Fondo*/

import { useState } from 'react';

export default function Ejercicio1() {
  const [bgColor, setBgColor] = useState('#ffffff');

  const cambiarColor = () => {
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
    setBgColor(randomColor);
  };

  return (
    <div style={{ backgroundColor: bgColor, height: '100vh', padding: '20px' }}>
      <h2>1. Cambiador de Color de Fondo</h2>
      <button onClick={cambiarColor}>Cambiar color</button>
    </div>
  );
}