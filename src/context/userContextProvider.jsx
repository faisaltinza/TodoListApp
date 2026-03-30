import userContext from "./userContext";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { useState } from "react";
import { app } from "../conf/conf";
import { getFirestore } from "firebase/firestore";



const UserContextProvider = ({children}) => {
    

    const [user, setUser] = useState(null);

    const auth = getAuth();

    onAuthStateChanged(auth, (currentUser) => {
        if (currentUser) {
            setUser(currentUser);
        } else {
            setUser(null);
        }
    })

    //database

    const db = getFirestore(app)

    return (
        <userContext.Provider value={{user, db}}>
            {children}
        </userContext.Provider>
    )
    }

export default UserContextProvider;

