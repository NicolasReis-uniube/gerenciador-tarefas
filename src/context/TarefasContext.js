import React, { createContext, useReducer, useState } from 'react';

export const TarefasContext = createContext();

function reducer(state, action) {
  switch (action.type) {
    case 'ADICIONAR':
      return [...state, { id: Date.now(), texto: action.payload, concluida: false }];
    case 'ALTERAR_CONCLUSAO':
      return state.map(t =>
        t.id === action.payload ? { ...t, concluida: !t.concluida } : t
      );
    default:
      return state;
  }
}

export function TarefasProvider({ children }) {
  const [tarefas, dispatch] = useReducer(reducer, []);
  const [filtro, setFiltro] = useState('todas');

  const adicionarTarefa = (texto) => {
    dispatch({ type: 'ADICIONAR', payload: texto });
  };

  const alternarConclusao = (id) => {
    dispatch({ type: 'ALTERAR_CONCLUSAO', payload: id });
  };

  return (
    <TarefasContext.Provider
      value={{ tarefas, adicionarTarefa, alternarConclusao, filtro, setFiltro }}
    >
      {children}
    </TarefasContext.Provider>
  );
}