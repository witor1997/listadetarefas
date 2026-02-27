import React, { useState, useMemo, useCallback } from "react";
import { useTarefas } from "../context/TarefasProvider";
import { useLocalStorage } from "../hooks/useLocalStorage";


// filtro explícito fora do component para não ser recriado em todas as renderizações
const FILTERS = {
  todas: () => true,
  ativas: (t) => !t.completed,
  concluidas: (t) => t.completed,
};

// cada item da lista vira seu próprio componente memoizado
const TaskItem = React.memo(function TaskItem({ task, onToggle, onRemove }) {
  console.log("renderizando item", task.id);
  return (
    <li>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />
      <span
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          marginLeft: "0.5rem",
        }}
      >
        {task.text}
      </span>
      <button style={{ marginLeft: "1rem" }} onClick={() => onRemove(task.id)}>
        Remover
      </button>
    </li>
  );
});

// componente de botões de filtro - não re-renderiza enquanto prop current for a mesma
const FilterBar = React.memo(function FilterBar({ current, onChange }) {
  console.log("Renderizando barra de filtros");
  return (
    <div style={{ margin: "0.5rem 0" }}>
      <button disabled={current === "todas"} onClick={() => onChange("todas")}>Todas</button>
      <button disabled={current === "ativas"} onClick={() => onChange("ativas")}>Ativas</button>
      <button disabled={current === "concluidas"} onClick={() => onChange("concluidas")}>Concluídas</button>
    </div>
  );
});

function ListaDeTarefas () {
  const { tarefas, setTarefas } = useTarefas();
  const [newTask, setNewTask] = useState("");
  
  // useLocalStorage persiste o filtro selecionado entre sessões
  const [filter, setFilter] = useLocalStorage("tarefas_filter", "todas");

  const addTask = useCallback(() => {
    if (newTask.trim() === "") return;
    setTarefas((prev) => [
      ...prev,
      { id: Date.now(), text: newTask, completed: false },
    ]);
    setNewTask("");
  }, [newTask, setTarefas]);

  const toggleTask = useCallback(
    (id) => {
      setTarefas((prev) =>
        prev.map((t) =>
          t.id === id ? { ...t, completed: !t.completed } : t
        )
      );
    },
    [setTarefas]
  );

  const removeTask = useCallback(
    (id) => {
      setTarefas((prev) => prev.filter((t) => t.id !== id));
    },
    [setTarefas]
  );

  // useMemo evita recalcular a lista filtrada quando nada mudou
  const filtered = useMemo(
    () => tarefas.filter(FILTERS[filter]),
    [tarefas, filter]
  );

  // para renderizar a barra de filtros apenas quando mudar filtro
  const changeFilter = useCallback((f) => setFilter(f), [setFilter]);

  return (
    <div>
      <h2>Lista de Tarefas</h2>
      <div>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Digite uma nova tarefa"
        />
        <button onClick={addTask}>Adicionar</button>
      </div>

      <FilterBar current={filter} onChange={changeFilter} />

      <ul>
        {filtered.map((t) => (
          <TaskItem
            key={t.id}
            task={t}
            onToggle={toggleTask}
            onRemove={removeTask}
          />
        ))}
      </ul>
    </div>
  );
}

export default React.memo(ListaDeTarefas);
