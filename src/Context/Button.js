import { useContext } from "react";
import UserContext  from "./UserContext";

function Button() {

    const {setUserOne}= useContext(UserContext)
  return (
    <Button onclick={()=> {
        setUserOne("Norah M");
    }}
    >
        Update User</Button>
  );
}

export default Button;