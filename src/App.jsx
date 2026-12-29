import { useState } from "react"
import { ChecklistsWrapper } from "./components/ChecklistsWrapper"
import { Container } from "./components/Container"
import { Dialog } from "./components/Dialog"
import { FabButton } from "./components/FabButton"
import { Footer } from "./components/Footer"
import { Header } from "./components/Header"
import { Heading } from "./components/Heading"
import { IconPlus, IconSchool } from "./components/icons"
import { SubHeading } from "./components/SubHeading"
import { ToDoItem } from "./components/ToDoItem"
import { ToDoList } from "./components/ToDoList"
import { ToDoForm } from "./components/ToDoForm"

function App() {

	const [todos, setTodos] = useState([
		{ id: 1, description: 'JSX e Componentes', completed: false, createdAt: '2025-06-12' },
		{ id: 2, description: 'Hooks em React', completed: true, createdAt: '2025-06-10' }
	]);
	const [dialogShown, setDialogShown] = useState(false);

	function toggleDialog() {

		setDialogShown(!dialogShown);

	}

	function addTodo(formData) {

		const description = formData.get("description");
		const newTodo = {
			id: todos.length + 1,
			description: description,
			completed: false,
			createdAt: new Date().toISOString().split('T')[0]
		}
		setTodos(prevState => [...prevState, newTodo]);
		toggleDialog();			
	}

	function toggleTodoCompletion(todo) {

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

	return (
		<main>
			<Container>
				<Header>
					<Heading>
						<IconSchool /> Plano de estudos
					</Heading>
				</Header>
				<ChecklistsWrapper>
					<SubHeading>Para estudar</SubHeading>
					<ToDoList>
						{todos
							.filter(t => !t.completed)
							.map((t) => {
								return <ToDoItem 
									key={t.id} 
									item={t} 
									onToggleCompletion={toggleTodoCompletion}
									onRemove={removeTodo} />
						})}
					</ToDoList>
					<SubHeading>Concluído</SubHeading>
					<ToDoList>
						{todos
							.filter(t => t.completed)
							.map((t) => {
								return <ToDoItem 
									key={t.id} 
									item={t} 
									onToggleCompletion={toggleTodoCompletion}
									onRemove={removeTodo} />
						})}
					</ToDoList>
					<Footer>
						<Dialog isShown={dialogShown} onClose={toggleDialog}>
							<ToDoForm onSubmit={addTodo} />
						</Dialog>
						<FabButton onClick={toggleDialog}>
							<IconPlus />
						</FabButton>
					</Footer>
				</ChecklistsWrapper>
			</Container>
		</main>
	)
}

export default App
