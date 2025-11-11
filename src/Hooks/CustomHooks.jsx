import { createContext } from "react";

export const logged = createContext({
    isLogged:false,
    setIsLogged:()=>{},
    currentUser:null,
    setCurrentUser:()=>{}
});
