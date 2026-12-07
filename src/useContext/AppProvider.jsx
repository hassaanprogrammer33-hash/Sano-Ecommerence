import React, { createContext, useContext, useState } from "react";

export const AppContent = createContext();



const AppProvider = ({ children }) => {



  const [type, setType] = useState("Hello World!");



  return <AppContent.Provider value={{
    type,
    setType
  }}>

    {children }


    </AppContent.Provider>;
};

// custom hook

export const useGlobal = ()=>{
   return useContext(AppContent)
}

export default AppProvider;
