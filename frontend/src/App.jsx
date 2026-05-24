import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const fetchTasks = async () => {
    try {
      const response = await fetch('/tasks');
      const data = await response.json();
      setTasks(data);
      setLoading(false);
    } catch (error) {
      console.error('Ошибка при получении задач:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    try {
      await fetch('/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTaskTitle, user_id: 1 }),
      });
      setNewTaskTitle('');
      fetchTasks();
    } catch (error) {
      console.error('Ошибка при добавлении:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`/tasks/${id}`, { method: 'DELETE' });
      setTasks(tasks.filter(task => task.id !== id));
    } catch (error) {
      console.error('Ошибка при удалении:', error);
    }
  };

  const handleToggle = async (task) => {
    try {
      await fetch(`/tasks/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !task.completed }),
      });
      setTasks(tasks.map(t =>
        t.id === task.id ? { ...t, completed: !t.completed } : t
      ));
    } catch (error) {
      console.error('Ошибка при обновлении:', error);
    }
  };

  return (
    <div className="app-container">
      <h1>Менеджер задач</h1>

      <form onSubmit={handleAddTask} className="add-form">
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          placeholder="Что нужно сделать?"
          className="task-input"
        />
        <button type="submit" className="add-btn">Добавить</button>
      </form>

      {loading ? (
        <p style={{textAlign: 'center'}}>Загрузка...</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              
              {/* Круглый чекбокс */}
              <div
                className={`task-checkbox ${task.completed ? 'filled' : ''}`}
                onClick={() => handleToggle(task)}
              />
              
              <span className="task-text">{task.title}</span>
              
              {/* Кнопка удаления в углу */}
              <button
                className="delete-btn"
                onClick={() => handleDelete(task.id)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;