import { useContext } from "react";
import UserContext  from "./UserContext";

function Currentuser() {

    const {userOne}= useContext(UserContext)
  return (
    <div>{userOne} </div>
  );
}

export default Currentuser;