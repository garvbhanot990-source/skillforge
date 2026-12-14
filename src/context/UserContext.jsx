import {  createContext,useEffect,useState } from "react";

export const Usercontext=createContext(null);

export function Userprovider({children}){
    const [user,setusers]=useState(()=> JSON.parse(localStorage.getItem("skillforge-user")));

    useEffect(()=>{
        if(user){
          
            localStorage.setItem("skillforge-user",JSON.stringify({...user,password:undefined}));
        }else{
            localStorage.removeItem("skillforge-user");
        }
    },[user]);

    function login(userData){
        setusers(userData)
    }

    function logout(){
        setusers(null);
    }

    function updateduser(updateduserdata){
        setusers(previous =>{
            if(!previous){
                return previous;
            }
            return{
                ...previous,
                ...updateduserdata
            }
        })
    }

return(
    <Usercontext.Provider value={{user,login,logout,updateduser}}>
        {children}
    </Usercontext.Provider>
)
}
