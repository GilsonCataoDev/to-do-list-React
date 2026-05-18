function TodoItem({ tarefa, onDelete, onConcluir }) {
    return (
        <div>
            <li style={{ textDecoration: tarefa.concluido ? 'line-through' : 'none' }}>{tarefa.task}
                <button onClick={() => onDelete(tarefa.id)}>Delete</button>
                <button onClick={() => onConcluir(tarefa.id)}>✅</button>
            </li>
        </div>
    )
}

export default TodoItem