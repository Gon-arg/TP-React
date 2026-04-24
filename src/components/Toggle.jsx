// Ejercicio 10:
// Crear un botón que permita mostrar u ocultar un mensaje (toggle).
import { useState } from 'react'

function Toggle() {

  // Estado booleano (true / false)
  const [visible, setVisible] = useState(true)

  return (
    <div>

      {/* Cambia entre true y false */}
      <button onClick={() => setVisible(!visible)}>
        Mostrar / Ocultar
      </button>

      {/* Render condicional */}
      {visible && <p> Este mensaje se puede ocultar</p>}
      {/* Si visible = true → se muestra
          Si visible = false → no aparece */}

    </div>
  )
}

export default Toggle
// boolean → true/false
// botón → cambia estado
// && → render condicional