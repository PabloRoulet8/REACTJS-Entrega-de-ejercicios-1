/*Calculadora Sencilla*/

import { useState } from 'react';

export default function Ejercicio5() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState('');

  const calcular = (operacion) => {
    setError('');
    setResultado(null);
    
    if (num1 === '' || num2 === '') {
      setError('Ambos campos son obligatorios');
      return;
    }
    
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    switch (operacion) {
      case '+': setResultado(n1 + n2); break;
      case '-': setResultado(n1 - n2); break;
      case '*': setResultado(n1 * n2); break;
      case '/':
        if (n2 === 0) {
          setError('No se puede dividir por cero');
        } else {
          setResultado(n1 / n2);
        }
        break;
      default: break;
    }
  };

  return (
    <div>
      <h2>5. Calculadora Sencilla</h2>
      <input 
        type="number" 
        value={num1} 
        onChange={(e) => setNum1(e.target.value)} 
        placeholder="Número 1" 
      />
      <input 
        type="number" 
        value={num2} 
        onChange={(e) => setNum2(e.target.value)} 
        placeholder="Número 2" 
      />
      <br />
      <button onClick={() => calcular('+')}>Sumar</button>
      <button onClick={() => calcular('-')}>Restar</button>
      <button onClick={() => calcular('*')}>Multiplicar</button>
      <button onClick={() => calcular('/')}>Dividir</button>
      
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {resultado !== null && <p>Resultado: {resultado}</p>}
    </div>
  );
}