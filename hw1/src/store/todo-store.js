import { create } from "zustand";

export const useTodoStore = create((set) => {
    
    return {
			todos: [],
			addTodo: (text) => {
				set(state => ({
					todos: [...state.todos, {
						id: crypto.randomUUID(),
						title: text,
						isCompleted: false,
					},],
				}))
			},

			deleteTodo: (id) => {
				set(state => ({
					todos: state.todos.filter((item) => item.id !== id)
				}))
			},

			
		};
})