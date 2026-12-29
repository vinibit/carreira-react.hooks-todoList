import { useState, use } from "react"
import TodoContext from "~/components/TodoProvider/TodoContext"
import { ChecklistsWrapper } from "./components/ChecklistsWrapper"
import { Container } from "./components/Container"
import { Dialog } from "./components/Dialog"
import { FabButton } from "./components/FabButton"
import { Footer } from "./components/Footer"
import { Header } from "./components/Header"
import { Heading } from "./components/Heading"
import { IconPlus, IconSchool } from "./components/icons"
import { TodoGroup } from "./components/TodoGroup"
import { ToDoForm } from "./components/ToDoForm"

function App() {
	
	const { todos, addTodo } = use(TodoContext);
	const [dialogShown, setDialogShown] = useState(false);

	function handleSubmit(formData) {
		
		addTodo(formData);
		toggleDialog();		
	}

	function toggleDialog() {

		setDialogShown(!dialogShown);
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
					<TodoGroup 
						todos={todos.filter(t => !t.completed)} 
						heading="Para estudar" 
					/>
					<TodoGroup 
						todos={todos.filter(t => t.completed)} 
						heading="Concluído" 
					/>
					<Footer>
						<Dialog isShown={dialogShown} onClose={toggleDialog}>
							<ToDoForm onSubmit={handleSubmit} />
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
