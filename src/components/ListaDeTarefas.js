import React from 'react';
import Tarefa from './Tarefa';

function ListaDeTarefas({ tarefas }) {
  return (
    <div style={{ marginTop: 20 }}>
      {tarefas.length === 0 ? (
        <p>Nenhuma tarefa encontrada.</p>
      ) : (
        tarefas.map(t => <Tarefa key={t.id} tarefa={t} />)
      )}
    </div>
  );
}

export default ListaDeTarefas;