import { useContext } from "react";
import {Usercontext} from "../context/UserContext";

export function useUser(){
    const context=useContext(Usercontext);
    if(context===null){
        throw new Error("useUser must be inside UserProvider");
        
    }
    return context
}