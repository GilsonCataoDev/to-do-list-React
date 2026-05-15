import React from 'React'
import useState from 'react'

const [tasks, setTask] = useState([])
const [newTask, setNewTask] = useState("")
export function App() {
  function newtask() {
    if (tasks.trim() !== "") {
      setNewTask(t => [...t, newTask])
      setNewTask("")
    }
  }

  function deleteTask(id) {
    const del = tasks.filter((e, i) => i !== id)
    setTask(del)
  }


  return (
    <div>
      <h1>To-do-list React</h1>
      <input type="text" placeholder="Add new task" value={tasks} ></input>
      <button className="btn-add" onClick={newtask()}> ADD </button>


      <ul>
      <button className="delete-button" onClick={() => deleteTask(id)}>Del</button>
      </ul>


    </div>

  )
}

