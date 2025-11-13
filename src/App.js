import React, { useState, useContext } from 'react';
import ListaDeTarefas from './components/ListaDeTarefas';
import { TarefasContext } from './context/TarefasContext';

function App() {
  const { tarefas, adicionarTarefa, filtro, setFiltro } = useContext(TarefasContext);
  const [texto, setTexto] = useState('');

  const handleAdd = () => {
    if (texto.trim() === '') return;
    adicionarTarefa(texto);
    setTexto('');
  };

  return (
    <div style={{ textAlign: 'center', padding: 20, fontFamily: 'Arial' }}>
      <h1>📝 Gerenciador de Tarefas</h1>

      <div>
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Digite uma tarefa..."
          style={{ padding: 8, width: 250, marginRight: 10 }}
        />
        <button onClick={handleAdd} style={{ padding: '8px 15px' }}>Adicionar</button>
      </div>

      <div style={{ marginTop: 20 }}>
        <button onClick={() => setFiltro('todas')}>Todas</button>
        <button onClick={() => setFiltro('pendentes')}>Pendentes</button>
        <button onClick={() => setFiltro('concluidas')}>Concluídas</button>
      </div>

      <ListaDeTarefas
        tarefas={tarefas.filter(tarefa => 
          filtro === 'todas' ? true :
          filtro === 'concluidas' ? tarefa.concluida :
          !tarefa.concluida
        )}
      />
    </div>
  );
}

export default App;