import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { FilterButtons, type TypeFilter } from './components/FilterButton'

export interface Itodo {
  id: string,
  name: string,
  completed: boolean
}

function App() {
  const [todo, setTodo] = useState<Itodo[]>([])
  const [filter, setfilter] = useState<TypeFilter>("all")



  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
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
