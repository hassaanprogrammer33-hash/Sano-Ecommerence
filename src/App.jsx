import React from "react";
import Screen from "./whatsapp/Screen";
import StateBasics from "./hooks/useState/StateBasics";
import CounterApp from "./hooks/CounterApp";
import Navbar from "./cheezious/Navbar";
import EffectBasic from "./useEffect/EffectBasic";
import CleanUp from "./useEffect/CleanUp";
import Apis from "./apis/Apis";
import Inputs from "./controlledInputs/Inputs";
import { Toaster } from "react-hot-toast";
import Instagram from "./apis/Instagram";
import LoremGenerator from "./controlledInputs/LoremGenerator";
import Generator from "./colorGenerator/Generator";
import MultipleControlled from "./multipleControlledInputs/MultipleControlled";
import RefBasic from "./Useref/RefBasic";
import CustomInput from "./controlledInputs/CustomInput";
import Secommerence from "./sanoEcommerence/Secommerence";
import Reducer from "./UseReducer/Reducer";
import ReducerTodo from "./UseReducer/ReducerTodo";

import Drills from "./propsDrilling/Drills";

const App = () => {
  return (
    <div>
      {/* <Screen />
      <StateBasics/>
      <CounterApp/> */}
      {/* <Navbar/> */}
      {/* <EffectBasic /> */}
      {/* <CleanUp/> */}
      {/* <Apis/> */}
      {/* <Instagram/> */}
      {/* <Inputs/> */}
      {/* <LoremGenerator/> */}
    
      {/* <Generator /> */}
      {/* <MultipleControlled/> */}
      {/* <RefBasic/> */}
      {/* <CustomInput/> */}
      <Secommerence/>
      {/* <Reducer/> */}
      {/* <ReducerTodo/> */}
       {/* <Drills/> */}
      <Toaster position="top-left" reverseOrder={false} />
    </div>
  );
};

export default App;
