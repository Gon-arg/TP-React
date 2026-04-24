// Ejercicio 8:
// Crear un componente que permita agregar elementos a una lista (por ejemplo, tareas).
// Se debe usar useState.
// Ejercicio 9:
// Agregar funcionalidad para eliminar elementos de la lista.
import { useState } from 'react'

function Tareas() {

  // Lista de tareas
  const [tareas, setTareas] = useState([])

  // Input actual
  const [nuevaTarea, setNuevaTarea] = useState('')

  // Función para agregar tarea
  const agregarTarea = () => {

    // Evita agregar vacío
    if (nuevaTarea.trim() === '') return

    // Creamos nueva lista (IMPORTANTE: no modificar la original)
    setTareas([...tareas, nuevaTarea])

    // Limpiamos input
    setNuevaTarea('')
  }

  // Función para eliminar tarea
  const eliminarTarea = (index) => {

    // Filtra todo menos la tarea clickeada
    const nuevasTareas = tareas.filter((_, i) => i !== index)

    setTareas(nuevasTareas)
  }

  return (
    <div>

      <h2>Lista de tareas</h2>

      {/* Input controlado */}
      <input
        value={nuevaTarea} // lo que se muestra
        onChange={(e) => setNuevaTarea(e.target.value)} // lo que se escribe
        placeholder="Nueva tarea"
      />

      <button onClick={agregarTarea}>
        Agregar
      </button>

      <ul>
        {/* Recorremos la lista */}
        {tareas.map((tarea, index) => (
          <li key={index}>
            {tarea}

            {/* Botón para eliminar */}
            <button onClick={() => eliminarTarea(index)}>
              x
            </button>
          </li>
        ))}
      </ul>

    </div>
  )
}

export default Tareas
// useState([]) → lista
// input → escribe tarea
// button → agrega
// map() → muestra lista
// filter() → elimina
