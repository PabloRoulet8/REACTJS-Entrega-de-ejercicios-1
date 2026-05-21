/*Generador de Contraseñas Aleatorias*/

import { useState } from 'react';

export default function Ejercicio7() {
  const [longitud, setLongitud] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const generarPassword = () => {
    setError('');
    setPassword('');
    
    const len = parseInt(longitud);
    if (!longitud || len < 4) {
      setError('La longitud debe ser mayor o igual a 4');
      return;
    }
    
    const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';
    let pass = '';
    
    for (let i = 0; i < len; i++) {
      const randomIndex = Math.floor(Math.random() * caracteres.length);
      pass += caracteres[randomIndex];
    }
    
    setPassword(pass);
  };

  return (
    <div>
      <h2>7. Generador de Contraseñas</h2>
      <input 
        type="number" 
        value={longitud} 
        onChange={(e) => setLongitud(e.target.value)} 
        placeholder="Longitud (mín. 4)" 
      />
      <button onClick={generarPassword}>Generar contraseña</button>
      
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {password && <p>Contraseña: <strong>{password}</strong></p>}
    </div>
  );
}