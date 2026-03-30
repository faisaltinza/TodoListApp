import userContext from '../context/userContext.js';
import  {useContext, useState, useEffect}  from 'react';
import {query, where, collection, onSnapshot, doc, deleteDoc, updateDoc } from "firebase/firestore";
import TodoItem from './TodoItem.jsx';

const TodoList = () => {
  const {db} = useContext(userContext)
  const {user} = useContext(userContext)

  const [todoItems, setTodoItems] = useState([]);

  useEffect(() => {
    if (!user?.uid) return;
    const q = query(collection(db, "Users", user.uid, "todos"), where("userId", "==", user.uid));
    
    const unsubscribe = onSnapshot(q, (snap) => {
      const data = snap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));
      setTodoItems(data);
    });
    
    return () => unsubscribe();
  }, [user?.uid, db])

  async function deleteTask(docId){{
    await deleteDoc(doc(db, "Users", user.uid, "todos", docId));
  
  }}
  
  async function editTask(docId, newText, completed){
    updateDoc(doc(db, "Users", user.uid, "todos", docId),{
      todo: newText,
      isCompleted: completed,
    })

  }
  
  

  return (

    
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-gray-700">Active Tasks </h2>
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Tasks Remaining</span>
      </div>

      <div className=" gap-4 flex flex-col-reverse">
        {/* Todo Items */}
        {todoItems.length > 0 ? todoItems.map((item) => <TodoItem key={item.docId} item={item} onDelete={deleteTask} onEdit={editTask} /> ) : <div className="text-center py-10 border-2 border-dashed border-gray-100 rounded-2xl">
          <p className="text-gray-400 text-sm">No more tasks! Time to relax. ☕</p>
        </div>}
        
        
        {/* Mock Item 2 (Empty state ke liye example) */}
        
      </div>
    </div>
  );
};

export default TodoList;