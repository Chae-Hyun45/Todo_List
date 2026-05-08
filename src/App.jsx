import { useState, useEffect } from 'react'

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos')
    return savedTodos ? JSON.parse(savedTodos) : []
  })
  const [input, setInput] = useState('')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }])
      setInput('')
    }
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="mx-auto w-full max-w-3xl">
        <div className="bg-white rounded-[32px] shadow-[0_35px_90px_rgba(15,39,65,0.12)] border border-slate-200/80 p-10">
          <h1 className="text-4xl font-bold text-sky-700 text-center mb-8 tracking-tight">할 일 목록</h1>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTodo()}
              placeholder="할 일을 입력하세요"
              className="flex-1 min-w-0 px-5 py-3 border border-sky-200 rounded-full text-slate-900 placeholder-slate-400 bg-white focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-sky-300 transition-all duration-300 shadow-sm"
            />
            <button
              onClick={addTodo}
              className="px-6 py-3 bg-sky-600 text-white rounded-full hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 transition-all duration-300 font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:scale-95"
            >
              추가
            </button>
          </div>

          <ul className="space-y-4">
            {todos.map(todo => (
              <li key={todo.id} className="flex items-center gap-4 bg-slate-50 p-4 rounded-3xl shadow-sm border border-slate-200/70 hover:shadow-md transition-all duration-300">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="shrink-0 w-6 h-6 text-sky-600 bg-white border-2 border-sky-200 rounded-full focus:ring-sky-400 focus:ring-2 transition-all duration-300"
                />
                <span className={`flex-1 text-slate-900 text-base sm:text-lg transition-all duration-300 ${todo.completed ? 'line-through text-slate-400' : ''}`}>
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-slate-400 hover:text-slate-600 focus:outline-none transition-colors duration-300 p-2 rounded-full hover:bg-slate-100 active:scale-95"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>

          {todos.length === 0 && (
            <div className="text-center py-10 text-slate-500">
              <p className="text-lg font-light">할 일을 추가해보세요! ✨</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
