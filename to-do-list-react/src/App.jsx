import { useState } from 'react';


function App() {
  const [tasks, setTask] = useState([])
  const [novaTarefa, setNovaTarefa] = useState('')

  function AdicionarTarefa (){
    if (novaTarefa.trim()) {
    let tarefa = {id: Date.now(),
      task:novaTarefa,
      concluido: false
    }
    setTask([...tasks, tarefa])
    setNovaTarefa('')
  }

  }
  return (
    <div>
      <h1>Todo List - React</h1>
      <input type='text' placeholder="Digite a Tarefa" value={novaTarefa} onChange={(e) => setNovaTarefa(e.target.value) }></input>
      <button onClick={AdicionarTarefa}></button>
      {tasks.map((tarefa) =>
      <li key={tarefa.id} >{tarefa.task}</li>
      )}
    </div>
  )
}

export default App

