import React, { useContext } from 'react';
import { TarefasContext } from '../context/TarefasContext';

function Tarefa({ tarefa }) {
  const { alternarConclusao } = useContext(TarefasContext);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 8
    }}>
      <input
        type="checkbox"
        checked={tarefa.concluida}
        onChange={() => alternarConclusao(tarefa.id)}
        style={{ marginRight: 8 }}
      />
      <span style={{
        textDecoration: tarefa.concluida ? 'line-through' : 'none'
      }}>
        {tarefa.texto}
      </span>
    </div>
  );
}

export default Tarefa;