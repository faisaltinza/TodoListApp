import React from 'react';

const ErrorModal = ({props}) => {
  return (
    
    /* Full screen overlay (Backdrop) */
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      {/* Modal Box */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Top Accent Bar (Red for Error) */}
        <div className="h-3 bg-red-500 w-full"></div>

        <div className="p-6 text-center">
          {/* Warning Icon Container */}
          <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>

          <h3 className="text-xl font-bold text-gray-800 mb-2">Opps! Kuch Gadbad Hai</h3>
          
          <p className="text-gray-600 text-sm leading-relaxed mb-6">
            {props.Errormsg}
          </p>

          {/* Action Button */}

          <button onClick={() => props.setError(false)} className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700 transform active:scale-95 transition">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorModal;