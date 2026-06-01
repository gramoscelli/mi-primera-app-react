import './App.css';
import { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };
    setTodos(prevTodos => [...prevTodos, newTodo]);
  };

  const removeTodo = (id) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && text.trim()) {
            addTodo(text.trim());
            setText('');
          }
        }}
        placeholder="Escribi una tarea..."
      />
      <button onClick={() => {
        if (text.trim()) {
          addTodo(text.trim());
          setText('');
        }
      }}>
        Agregar
      </button>
      {todos.map(todo => (
        <div key={todo.id}>
          <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
            {todo.text}
          </span>
          <button onClick={() => toggleTodo(todo.id)}>
            {todo.completed ? 'Desmarcar' : 'Marcar'}
          </button>
          <button onClick={() => removeTodo(todo.id)}>
            Eliminar
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
