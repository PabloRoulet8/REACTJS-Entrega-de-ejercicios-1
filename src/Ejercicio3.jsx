/*Lista Dinámica*/

import { useState } from 'react';

export default function Ejercicio3() {
  const [tareas, setTareas] = useState([]);
  const [input, setInput] = useState('');

  const agregarTarea = () => {
    if (input.trim() === '') return;
    setTareas([...tareas, input]);
    setInput('');
  };

  const eliminarTarea = (index) => {
    setTareas(tareas.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h2>3. Lista Dinámica</h2>
      <input 
        type="text" 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
      />
      <button onClick={agregarTarea}>Agregar</button> {/* [cite: 31] */}
      
      <ul>
        {tareas.map((tarea, index) => (
          <li key={index}>
            {tarea} 
            <button onClick={() => eliminarTarea(index)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}