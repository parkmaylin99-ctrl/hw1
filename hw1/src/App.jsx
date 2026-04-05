import { use, useState } from 'react'
import './App.css'
import {Todos} from './components/todos'
import {useTodoStore} from './store/todo-store'

function App() {
  
  return (
    <>
    <Todos/>
    </>
  )
}

export default App
