import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { FilterButtons, type TypeFilter } from './components/FilterButton'
import { IFormData, initialFormData } from './components/Form'

export interface Itodo {
  id: string,
  name: string,
  completed: boolean
}

function App() {
  const [todos, setTodos] = useState<Itodo[]>(() => {
  const saved = localStorage.getItem("todos")
  return saved ? JSON.parse(saved): []})
  const [filter, setfilter] = useState<TypeFilter>("all")
  const [formData, setFormData] = useState<IFormData>(initialFormData)
  
})  
  useEffect(() => {
    localStorage.setItem('todos',JSON.stringify(todos));
  },[todos]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (formData.name.trim() === "") return
    const newTodo = {
      ...FormData,
      id: Date.now()
    }as Itodo
    setTodo((old) => [...old, newTodo])
  }

  return (
    <>
         <div className="app-container">
      <h1 className="app-title">📝 Мои задачи</h1>
      
      {/* Форма добавления задачи */}
      <div className="todo-form">
        <input
          type="text"
          className="todo-input"
          placeholder="Введите новую задачу..."
        />
        <button type="button" className="btn btn-add">
          Добавить
        </button>
      </div>
      
      {/* Кнопки фильтрации */}
    <FilterButtons 
    currentFilter={filter}
    onFilterChange={setfilter} />
      
      {/* Список задач */}
      <ul className="todo-list">
        <li className="todo-item">
          <input
            type="checkbox"
            className="todo-checkbox"
          />
          <span className="todo-text">
            Изучить React Hooks
          </span>
          <button className="btn btn-delete">
            Удалить
          </button>
        </li>
        
        <li className="todo-item">
          <input
            type="checkbox"
            className="todo-checkbox"
            checked
            readOnly
          />
          <span className="todo-text completed">
            Прочитать документацию
          </span>
          <button className="btn btn-delete">
            Удалить
          </button>
        </li>
        
        <li className="todo-item">
          <input
            type="checkbox"
            className="todo-checkbox"
          />
          <span className="todo-text">
            Создать Todo-приложение
          </span>
          <button className="btn btn-delete">
            Удалить
          </button>
        </li>
      </ul>
    </div>
    </>
  )
}

export default App
