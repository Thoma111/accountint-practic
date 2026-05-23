import { useState, useEffect } from 'react';
import './App.css'; // Убедись, что этот файл импортируется

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // --- 1. ПОЛУЧЕНИЕ ЗАДАЧ (GET) ---
  const fetchTasks = async () => {
    try {
      // Используем относительный путь /tasks (прокси Vite направит его на localhost:5000)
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

  // --- 2. ДОБАВЛЕНИЕ ЗАДАЧИ (POST) ---
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    try {
      await fetch('/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTaskTitle, user_id: 1 }),
      });

      setNewTaskTitle(''); // Очистить поле
      fetchTasks(); // Обновить список
    } catch (error) {
      console.error('Ошибка при добавлении:', error);
    }
  };

  // --- 3. УДАЛЕНИЕ ЗАДАЧИ (DELETE) ---
  const handleDelete = async (id) => {
    try {
      await fetch(`/tasks/${id}`, { method: 'DELETE' });
      // Мгновенно удаляем задачу из интерфейса (без перезагрузки)
      setTasks(tasks.filter(task => task.id !== id));
    } catch (error) {
      console.error('Ошибка при удалении:', error);
    }
  };

  // --- 4. ИЗМЕНЕНИЕ СТАТУСА (PUT) ---
  const handleToggle = async (task) => {
    try {
      await fetch(`/tasks/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !task.completed }), // Инвертируем статус
      });
      // Мгновенно обновляем статус в интерфейсе
      setTasks(tasks.map(t => 
        t.id === task.id ? { ...t, completed: !t.completed } : t
      ));
    } catch (error) {
      console.error('Ошибка при обновлении:', error);
    }
  };

  return (
    <div className="app-container">
      <h1>📝 Менеджер задач</h1>

      {/* Форма добавления */}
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

      {/* Список задач */}
      {loading ? (
        <p>Загрузка...</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              
              {/* Клик по тексту меняет статус */}
              <span className="task-text" onClick={() => handleToggle(task)}>
                {task.completed ? '✅ ' : '⏳ '} {task.title}
              </span>

              {/* Кнопка удаления */}
              <button 
                className="delete-btn" 
                onClick={() => handleDelete(task.id)}
              >
                🗑️
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;