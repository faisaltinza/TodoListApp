

function ButtonLoading(props) {
  return (
    <button 
            disabled={true} // Loading ke waqt button disable hona chahiye
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-blue-700           transform active:scale-95 transition disabled:bg-blue-400 disabled:cursor-not-allowed"
            >
            {/* Spinner Icon (Sirf Tailwind classes se) */}
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
  
            <span>{props.prop}</span>
    </button>
  )
}

export default ButtonLoading