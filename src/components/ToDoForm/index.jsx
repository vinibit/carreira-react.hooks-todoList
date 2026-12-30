import './todo-form.style.css';
import { ActionButton } from '~/components/ActionButton';
import TextInput from '~/components/TextInput';

export function ToDoForm({ onSubmit, defaultValue }) {
    return (
        <form className="todo-form" action={onSubmit}>
            <TextInput
                name="description" 
                placeholder="Digite o item que deseja adicionar" 
                defaultValue={defaultValue}
                required
            />
            <ActionButton>
                Salvar item
            </ActionButton>
        </form>
    );
}