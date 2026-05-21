/*Lista de Tareas con LocalStorage*/

import { useState, useEffect } from 'react';

export default function Ejercicio9() {
  // Inicializa el estado leyendo localStorage
  const [tareas, setTareas] = useState(() => {
    const guardadas = localStorage.getItem('tareas');
    return guardadas ? JSON.parse(guardadas) : [];
  });
  
  const [input, setInput] = useState('');

  // Actualiza localStorage cada vez que el estado 'tareas' cambia
  useEffect(() => {
    localStorage.setItem('tareas', JSON.stringify(tareas));
  }, [tareas]);

  const agregarTarea = () => {
    if (input.trim() === '') return;
    setTareas([...tareas, { id: Date.now(), texto: input, completada: false }]);
    setInput('');
  };

  const toggleCompletada = (id) => {
    setTareas(tareas.map(t => 
      t.id === id ? { ...t, completada: !t.completada } : t
    ));
  };

  const limpiarCompletadas = () => {
    setTareas(tareas.filter(t => !t.completada));
  };

  return (
    <div>
      <h2>9. Lista de Tareas con LocalStorage</h2>
      <input 
        type="text" 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Nueva tarea..."
      />
      <button onClick={agregarTarea}>Agregar</button>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tareas.map(tarea => (
          <li 
            key={tarea.id} 
            style={{ textDecoration: tarea.completada ? 'line-through' : 'none' }}
          >
            <input 
              type="checkbox" 
              checked={tarea.completada} 
              onChange={() => toggleCompletada(tarea.id)} 
            />
            {tarea.texto}
          </li>
        ))}
      </ul>
      
      <button onClick={limpiarCompletadas}>Limpiar completadas</button>
    </div>
  );
}