import Titulo from './components/Titulo'
import Bienvenida from './components/Bienvenida'
import Lista from './components/Lista'
import Contador from './components/Contador'
import InputTexto from './components/InputTexto'
import Tareas from './components/Tareas'
import Toggle from './components/Toggle'
function App() {
  return (
    <div>
      <Titulo />
      <Bienvenida nombre="Usuario" />
      <Lista />
      <Contador />
      <InputTexto />
      <Tareas />
      <Toggle />
    </div>
  )
}

export default App