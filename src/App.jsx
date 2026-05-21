import { useState } from 'react';
import Ejercicio1 from './Ejercicio1';
import Ejercicio2 from './Ejercicio2';
import Ejercicio3 from './Ejercicio3';
import Ejercicio4 from './Ejercicio4';
import Ejercicio5 from './Ejercicio5';
import Ejercicio6 from './Ejercicio6';
import Ejercicio7 from './Ejercicio7';
import Ejercicio8 from './Ejercicio8';
import Ejercicio9 from './Ejercicio9';

export default function App() {
  const [ejercicioActivo, setEjercicioActivo] = useState(null);

  const renderizarEjercicio = () => {
    switch (ejercicioActivo) {
      case 1: return <Ejercicio1 />;
      case 2: return <Ejercicio2 />;
      case 3: return <Ejercicio3 />;
      case 4: return <Ejercicio4 />;
      case 5: return <Ejercicio5 />;
      case 6: return <Ejercicio6 />;
      case 7: return <Ejercicio7 />;
      case 8: return <Ejercicio8 />;
      case 9: return <Ejercicio9 />;
      default: return <p>Selecciona un ejercicio del menú para comenzar.</p>;
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Entrega de Ejercicios React</h1>
      
      <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button 
            key={num} 
            onClick={() => setEjercicioActivo(num)}
            style={{
              padding: '10px 15px',
              backgroundColor: ejercicioActivo === num ? '#007BFF' : '#E0E0E0',
              color: ejercicioActivo === num ? 'white' : 'black',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Ejercicio {num}
          </button>
        ))}
      </nav>
      
      <hr style={{ marginBottom: '20px' }} />
      
      <main style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', minHeight: '300px' }}>
        {renderizarEjercicio()}
      </main>
    </div>
  );
}