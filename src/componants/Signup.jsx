import  { useState, useContext, useEffect, use } from 'react';
import { getAuth, createUserWithEmailAndPassword} from "firebase/auth"
import { useNavigate } from 'react-router';
import userContext from '../context/userContext';
import Button from './Button';
import ButtonLoading from './ButtonLoading';
import ErrorModal from './Errormodel'; 

const auth = getAuth();


const Signup = () => {

  const {user} = useContext(userContext)

  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // Password visibility state

  const [Loading, setLoading] = useState(false);
  const [Error, setError] = useState(false);
  const [Errormsg, setErrormsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    createUserWithEmailAndPassword(auth, email , password)
    .then((userCredential) => {
    if (userCredential.user || user.uid) {
      setLoading(false);
       // ⚠ lowercase
    }
    })
    .catch((error) => {const msg = error.code.replace("auth/", "") ; setErrormsg(msg); setError(true) ; setLoading(false);});
  };

  useEffect(() => {
    if (user){
      navigate('/')
    }
  }, [user])

  return (
    <div className="h-[calc(80vh-100.8px+64px)] flex-1 flex items-center justify-center p-6 bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">Create Account 🚀</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Email Address</label>
            <input 
              type="email" 
              placeholder="faisal@example.com"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password Field with Toggle */}
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Password</label>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} // Type change logic
                placeholder="Enter your password"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-blue-600 hover:text-blue-800 transition"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {Loading ? <ButtonLoading prop='Signing in...'/> :<Button prop='Sign in'/>}
          
          
          
        </form>
      </div>
      {Error && <ErrorModal props={{Errormsg,setError}}/> }
      
    </div>
  );
};

export default Signup;