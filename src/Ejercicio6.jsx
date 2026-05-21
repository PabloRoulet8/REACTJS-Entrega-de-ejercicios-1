/*Temporizador con Inicio, Pausa y Reinicio*/

import { useState, useEffect } from 'react';

export default function Ejercicio6() {
  const [segundos, setSegundos] = useState(0);
  const [activo, setActivo] = useState(false);

  useEffect(() => {
    let intervalo = null;
    if (activo) {
      intervalo = setInterval(() => {
        setSegundos((s) => s + 1);
      }, 1000);
    } else if (!activo && segundos !== 0) {
      clearInterval(intervalo);
    }
    return () => clearInterval(intervalo);
  }, [activo, segundos]);

  const formatearTiempo = () => {
    const h = Math.floor(segundos / 3600).toString().padStart(2, '0');
    const m = Math.floor((segundos % 3600) / 60).toString().padStart(2, '0');
    const s = (segundos % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  return (
    <div>
      <h2>6. Temporizador</h2>
      <h3>{formatearTiempo()}</h3>
      <button onClick={() => setActivo(true)}>Iniciar</button>
      <button onClick={() => setActivo(false)}>Pausar</button>
      <button onClick={() => { setActivo(false); setSegundos(0); }}>Reiniciar</button>
    </div>
  );
}