import React, { act, useReducer } from "react";

const Reducer = () => {
  let initialState = 0;

  const reducer = (state,action) => {
    if(action.type === "INC"){
        return state + 1;
    }
    else if (action.type === "DEC"){
        if(state <= 0){
            return 0
        }
        else{
            return state;
        }
    }
    else{
        return 0;
    }
  };

  const [state, despatch] = useReducer(reducer, initialState);

  return (
    <>
      <div className="flex flex-col gap-3 items-center justify-center my-5">
        <h1 className="text-5xl">{state}</h1>
        <div className="flex items-center gap-3">
          <button onClick={()=>despatch({type:"INC"})} className="p-2 rounded-xl text-center hover:scale-95 cursor-pointer bg-gray-500 text-white">
            Increase
          </button>
          <button onClick={()=>despatch({type:"DEC"})} className="p-2 rounded-xl text-center hover:scale-95 cursor-pointer bg-gray-500 text-white">
            Decrease
          </button>
          <button onClick={()=>despatch({typ : "RES"})} className="p-2 rounded-xl text-center hover:scale-95 cursor-pointer bg-gray-500 text-white">
            Reset
          </button>
        </div>
      </div>
    </>
  );
};

export default Reducer;
