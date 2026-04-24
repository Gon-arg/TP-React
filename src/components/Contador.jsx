// Ejercicio 5:
// Crear un componente Contador que aumente un número al hacer clic en un botón.
// Debe utilizar useState.
// Ejercicio 6:
// Modificar el contador para que también permita disminuir el valor.

import { useState } from 'react' // Hook para manejar estado
// Los Hooks son funciones especiales de React (introducidas en la versión 16.8) que permiten 
// a los componentes funcionales "engancharse" al estado, ciclo de vida y otras características de React,
// sin necesidad de usar componentes de clase.

function Contador() {

  // Estado: guarda el valor del contador
  const [count, setCount] = useState(0)
  // count = valor actual
  // setCount = función para actualizarlo

  return (
    <div>
      {/* Mostramos el valor */}
      <h2>Contador: {count}</h2>

      {/* Botón que suma */}
      <button onClick={() => setCount(count + 1)}>
        + Sumar
      </button>

      {/* Botón que resta */}
      <button onClick={() => setCount(count - 1)}>
        - Restar
      </button>
    </div>
  )
}

export default Contador
// useState → guarda dato
// onClick → cambia dato
// React → re-renderiza automáticamente