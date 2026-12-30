import { use } from "react"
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
import { EmptyState } from "./components/EmptyState"

function App() {
	
	const { todos, addTodo, editTodo, showDialog, selectedTodo, openDialog, closeDialog } = use(TodoContext);	

	function handleSubmit(formData) {
		
		if (selectedTodo) {
			editTodo(formData);
		} else {
			addTodo(formData);
		}

		closeDialog();		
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
					{todos.length === 0 && <EmptyState />}
					<TodoGroup 
						todos={todos.filter(t => t.completed)} 
						heading="Concluído" 
					/>
					<Footer>
						<Dialog isShown={showDialog} onClose={closeDialog}>
							<ToDoForm 
								defaultValue={selectedTodo?.description || ""}
								onSubmit={handleSubmit} 
							/>
						</Dialog>
						<FabButton onClick={() => openDialog()}>
							<IconPlus />
						</FabButton>
					</Footer>
				</ChecklistsWrapper>
			</Container>
		</main>
	)
}

export default App
