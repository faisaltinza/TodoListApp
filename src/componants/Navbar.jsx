import {Link, useLocation, useNavigate } from "react-router";
import {getAuth,signOut} from 'firebase/auth'
import { useEffect,useState } from "react";
import userContext from "../context/userContext";
import { useContext } from "react";
import ErrorModal from "./Errormodel";

const Navbar = () => {
  const location = useLocation();
  const pathname = location.pathname;
  const auth = getAuth();

  const {user} = useContext(userContext);
  const navigate = useNavigate()
  const [Error, setError] = useState(false);
  const [Errormsg, setErrormsg] = useState('');

function handleSignout() {
  signOut(auth)
  .then()
  .catch((error) => {
    const msg = error.code.replace("auth/", "") ; setErrormsg(msg); setError(true)
  })}

  useEffect(() => {
    if(!user){
      navigate("/login")
    }
  }, [user])
  
 

  return (
    <nav className="bg-gray-800 p-4 text-white shadow-md flex justify-between items-center">
      <div className="text-xl font-bold italic">📋 Omars Todo app</div>
      <ul>
      
      {pathname === '/login' && (
        <Link to='/signup'>
          <button className="bg-blue-600 py-1 px-4 rounded-lg hover:bg-blue-800">SignUp</button>
        </Link>
        )}

      {pathname === '/signup' && (
        <Link to='/login'>
          <button className="bg-blue-600 py-1 px-4 rounded-lg hover:bg-blue-800">Login</button>
        </Link>
        )}
      
      {pathname === '/' && (
        <button onClick={handleSignout} className="bg-blue-600 py-1 px-4 rounded-lg hover:bg-blue-800">Logout</button>
        )}

        {/* {<button onClick={handleSignout} className="bg-blue-600 py-1 px-4 rounded-lg hover:bg-blue-800">Logout</button>} */}
      </ul>
      {Error && <ErrorModal props={{Errormsg,setError}}/> }
    </nav>
  );
};

export default Navbar;