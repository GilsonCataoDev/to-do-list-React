import React from 'react';
import { useState, useEffect } from 'react';
import TodoItem from './components/todoItem';
 
function App() {
 
  // useState com função de inicialização (lazy init)
  // a função só executa uma vez, na montagem do componente
  // evita o problema de salvar [] por cima dos dados antes de carregar
  const [tasks, setTask] = useState(() => {
    const salvas = JSON.parse(localStorage.getItem('tasks')) // lê a string salva e converte pra array
    return salvas || [] // se não tiver nada salvo, começa com array vazio
  })
 
  // estado separado só para controlar o valor do input
  // inputs controlados em React sempre precisam de um estado próprio
  const [novaTarefa, setNovaTarefa] = useState('')
 
  // useEffect com dependência [tasks]
  // executa toda vez que o array tasks muda
  // JSON.stringify converte o array pra string, pois localStorage só aceita strings
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])
 
  function AdicionarTarefa() {
    // .trim() remove espaços em branco — evita adicionar tarefas vazias
    if (novaTarefa.trim()) {
      let tarefa = {
        id: Date.now(),    // gera um número único baseado no horário atual
        task: novaTarefa,  // texto digitado no input
        concluido: false   // toda tarefa começa como não concluída
      }
      // spread operator: copia o array atual e adiciona a nova tarefa no final
      
      setTask([...tasks, tarefa])
      setNovaTarefa('') // limpa o input após adicionar
    }
  }
 
  function DeleteTarefa(id) {
    // .filter() retorna um novo array apenas com os itens que passam na condição
    // aqui: mantém todas as tarefas EXCETO a que tem o id recebido
    setTask(tasks.filter((t) => t.id !== id))
  }
 
  function Concluir(id) {
    // .map() percorre cada item e retorna um novo array
    // quando encontra a tarefa certa, usa spread para copiar o objeto
    // e sobrescreve só o campo concluido (toggle: true vira false, false vira true)
    setTask(tasks.map((t) => {
      if (t.id === id) return { ...t, concluido: !t.concluido }
      return t // os outros itens voltam sem alteração
    }))
  }
 
  return (
    <div>
      <h1>Todo List - React</h1>
 
      {/* input controlado: value vem do estado, onChange atualiza o estado */}
      <input
        type='text'
        placeholder="Digite a Tarefa"
        value={novaTarefa}
        onChange={(e) => setNovaTarefa(e.target.value)}
      />
 
      <button onClick={AdicionarTarefa}>Adicionar</button>
 
      {/* .map() transforma cada objeto do array em um componente JSX */}
      {tasks.map((tarefa) => (
        <TodoItem
          key={tarefa.id}       // key obrigatória em listas — ajuda o React a identificar cada item
          tarefa={tarefa}       // passa o objeto inteiro como prop
          onDelete={DeleteTarefa}   // passa a função (sem chamar) como prop
          onConcluir={Concluir}     // o componente filho chama quando o botão é clicado
        />
      ))}
    </div>
  )
}
 
export default App
 