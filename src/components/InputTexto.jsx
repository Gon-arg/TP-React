// Ejercicio 7:
// Crear un input que capture texto y lo muestre en tiempo real en pantalla.
// Se debe utilizar state y eventos (onChange).
import { useState } from 'react'

function InputTexto() {

  // Estado para guardar lo que escribe el usuario
  const [texto, setTexto] = useState('')

  return (
    <div>

      <input
        type="text"
        placeholder="Escribí algo..."

        // Cada vez que escribís:
        onChange={(e) => setTexto(e.target.value)}
        // e.target.value = lo que hay en el input
      />

      {/* Mostramos lo que escribió */}
      <p>Texto: {texto}</p>

    </div>
  )
}

export default InputTexto
// input → evento onChange
// evento → captura valor
// useState → guarda valor
// JSX → lo muestra