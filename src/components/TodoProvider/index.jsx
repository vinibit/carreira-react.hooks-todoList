import TodoContext from "./TodoContext";
import { useEffect, useState } from "react";

const LOCAL_STORAGE_KEY = "todos";
const initialState = [
        { id: 1, description: 'JSX e Componentes', completed: false, createdAt: '2025-06-12' },
        { id: 2, description: 'Hooks em React', completed: true, createdAt: '2025-06-10' }
    ];

function TodoProvider({ children }) {
    
    const savedTodos = localStorage.getItem(LOCAL_STORAGE_KEY);

    const [todos, setTodos] = useState(savedTodos ? JSON.parse(savedTodos) : initialState);
    const [showDialog, setShowDialog] = useState(false);
    const [selectedTodo, setSelectedTodo] = useState();

    useEffect(() => {

        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(todos));
    }, [todos]);

    function addTodo(formData) {

        const description = formData.get("description");
        const newTodo = {
            id: todos.length + 1,
            description: description,
            completed: false,
            createdAt: new Date().toISOString().split('T')[0]
        }
        setTodos(prevState => [...prevState, newTodo]);        
    }

    function editTodo(formData) {

        const description = formData.get("description");
        setTodos(prevState => prevState.map(t => {

            if (t.id !== selectedTodo.id) return t;
            return {
                ...t,
                description: description
            };
        }));
    }

    function toggleTodoCompleted(todo) {

        setTodos(prevState => prevState.map(t => {

            if (t.id !== todo.id) return t;
            return {
                ...t,
                completed: !t.completed
            };
        }));
    }

    function removeTodo(todo) {

        setTodos(prevState => prevState.filter(t => t.id !== todo.id));
    }

    function openDialog(todo) {
        
        setSelectedTodo(todo || null);                
        setShowDialog(true);
    }

    function closeDialog() {
        
        setShowDialog(false);
        setSelectedTodo(null);
    }

    return (
        <TodoContext.Provider 
            value={{ 
                todos,
                showDialog,
                selectedTodo,
                addTodo,
                editTodo,
                toggleTodoCompleted, 
                removeTodo,                
                openDialog,
                closeDialog,
            }}> 
                {children}
        </TodoContext.Provider>
    )
}

export { TodoProvider };