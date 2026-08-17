import { useState, useEffect } from 'react'

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [texto, setTexto] = useState('');

  // 1. Carregar os dados do localStorage apenas UMA vez ao abrir (com [])
  useEffect(() => {
    const salvas = localStorage.getItem('tarefas');
    if (salvas) {
      setTarefas(JSON.parse(salvas));
    }
  }, []);

  // 2. Salvar no localStorage quando a lista 'tarefas' for modificada
  useEffect(() => {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
  }, [tarefas]);

  // 3. Adicionar nova tarefa
  const adicionar = (e) => {
    e.preventDefault();
    if (!texto.trim()) return;
    setTarefas([...tarefas, { texto }]);
    setTexto('');
  }

  // 4. Remover tarefa
  const remover = (index) => {
    const novas = tarefas.filter((_, i) => i !== index);
    setTarefas(novas);
  }

  return (
    <div className="container mt-4">
      <h2>Gerenciador de Tarefas</h2>
      <form onSubmit={adicionar} className="d-flex gap-2 my-3">
        <input
          type="text"
          className="form-control"
          placeholder="Digite uma nova tarefa..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">Adicionar</button>
      </form>

      <ul className="list-group">
        {tarefas.map((item, index) => (
          <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
            {item.texto}
            <button className="btn btn-danger btn-sm" onClick={() => remover(index)}>
              Remover
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
