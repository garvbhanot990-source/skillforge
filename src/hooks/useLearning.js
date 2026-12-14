import { LearningContext } from "../context/LearningContext";
import { useContext } from "react";

export function useLearning(){
    const context=useContext(LearningContext);
    if(context===null){
        throw new Error("useLearning must be used inside learning provider");
        
    }
    return context
}