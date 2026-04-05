import { useState } from "react"
import { useTodoStore } from "../store/todo-store"

export function Todos() {
    const [text, setText] = useState('')
    const {  todos, addTodo, deleteTodo } = useTodoStore()
    const onCreate = () => {addTodo(text),
        setText('')
    }
    return (
        <>
        <div>
            <input type="text" placeholder="Text" value={text} onChange={e => setText(e.target.value)} />
            <button onClick={onCreate}>create</button>
        </div>
        <ul>
            {todos?.map((todo) => (
                <li key={todo.id}>
                    <span>{todo.title}</span>
                    <button onClick={() => deleteTodo(todo.id)}>delete</button>
                </li>
            ))}
        </ul>
        </>
    )
}