import { useState } from "react";
function TodoItem({item,onDelete,onEdit}) {

  const [isEditing, setIsEditing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(item.isCompleted);
  const [Text, setText] = useState(item.todo);

  function handleEdit () {
    if (isCompleted) return
    setIsEditing((prev) => !prev);
    if (isEditing){
      onEdit(item.id, Text, isCompleted)
    }
  }

  return (
    <div>

    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-transparent hover:border-blue-200 transition-all group">
          <div className=" w-full flex items-center gap-4">
            <div onClick={() => {const newCompleted = !isCompleted; setIsCompleted(newCompleted); onEdit(item.id, Text, newCompleted)}} className={`w-6 h-6 rounded-full border-2 border-blue-400 flex items-center justify-center cursor-pointer ${isCompleted ? "bg-blue-400" : "bg-blue-50" } `}>

            </div>
            <input className={`flex-1 ${isEditing && "bg-blue-200"} ${isCompleted && "line-through"}  text-gray-700 font-medium`} type="text" onChange={(e) => (setText(e.target.value))} readOnly={!isEditing} disabled={!isEditing} value={Text} />

          </div>

          
          


         


          <div className="flex gap-2">
            <button onClick={handleEdit} className={` ${isEditing ? "text-blue-400" : "text-gray-400"} p-2  hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors`}>
              {/* Edit Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
            <button onClick={() => (onDelete(item.docId))} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
              {/* Delete Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>

    </div>
  )
}

export default TodoItem