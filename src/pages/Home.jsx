import { useNavigate } from "react-router"
import TodoForm from "../componants/Todoform"
import TodoList from "../componants/Todolist"




function Home() {

  
  return (
    <>
    <TodoForm/>
    <TodoList/>
    </>
  )
}

export default Home