import {useState} from "react";
import User from "./User";
import UserContext from "./UserContext";




function Context() {

    const [userOne, setUserOne]= useState("Norah")

    const userValues= {userOne, setUserOne}

  return (
    <UserContext.Provider value={userValues}>
        <User/>
    </UserContext.Provider>
  )    
  
}

export default Context;