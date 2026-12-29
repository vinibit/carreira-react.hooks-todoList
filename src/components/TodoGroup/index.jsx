import { SubHeading } from "../SubHeading"
import { ToDoList } from "../ToDoList"
import { ToDoItem } from "../ToDoItem"

export function TodoGroup({ todos, heading }) {
    return (
        <>
            <SubHeading>
                {heading}
            </SubHeading>
            <ToDoList>
                {todos                    
                    .map((t) => {
                        return <ToDoItem
                            key={t.id}
                            item={t} 
  />
                    })}
            </ToDoList>
        </>
    )
}