import userContext from '../context/userContext.js';
import  {useContext}  from 'react';
import { doc, setDoc,collection} from "firebase/firestore";
 
import { useState } from 'react';



const TodoForm = () => {
  const {db} = useContext(userContext)
  const {user} = useContext(userContext)

  const [Input, setInput] = useState("");

  async function addtask( ){

    if (Input){
    const newTodoRef = doc(collection(db, "Users", user.uid, "todos"))
    setInput("");
    await setDoc(doc(db, "Users", user.uid,"todos",newTodoRef.id), {
    todo: Input,
    userId: user.uid,
    docId: newTodoRef.id,
    isCompleted: false,
    });
    console.log("task added")
    setInput("");
  } else return
  }

  


  

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
      <h2 className="text-lg font-bold mb-4 text-gray-700">Add New Task ✍️</h2>
      <form className="flex flex-col md:flex-row gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        addtask();
      }}
      >
        <input 
          type="text" 
          placeholder="What's on your mind?"
          className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-gray-50 transition-all"
          value={Input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button 
          type="button"
          className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 active:scale-95 transition-transform shadow-lg shadow-blue-100"
          onClick={addtask}
        >
          Add Task
        </button>
      </form>
    </div>
  );
};

export default TodoForm;