import React, { useReducer, useState } from "react";

const ReducerTodo = () => {

  const initialState = {
    error:false,
    success:false,
    message:'',
    data:[]
  }

  const reduce = (state,action)=>{
    if(action.type === "ERR"){
      return{
        ...state,
        error:true,
        message:"Please Fill the Field",
        success:false
      }
    }
    else if(action.type === "RES"){
      return{
        ...state,
        error:false,
        success:false,
        message:''
       
      }
    }
    else if(action.type === "ADD"){
      return{
        ...state,
        error:false,
        message:'Successfully Fill',
        success:true,
        data:[...state.data,action.payloads]

      }
    }

  }
  const [state,despatch] = useReducer(reduce,initialState);

  
  const[todo,setTodo] = useState('');

  const handleClick = (e)=>{
    e.preventDefault();

    if(!todo){

     despatch({type:"ERR"})
    }
    else{
      despatch({type:"ADD", payloads:todo})
    }

    setTimeout(()=>{
      despatch({type:"RES"})

    },3000)

  }


  return (
    <div>
      <div className="flex flex-col items-center justify-center gap-3 my-5">
        <label type="text" className="text-xl" />
        Todo-List
        <input
          value={todo}
          onChange={(e)=>setTodo(e.target.value)}
          type="text"
          placeholder="Enter here"
          className="p-2 border border-gray-700 focus:border-green-500 outline-0 w-1/4"
        />
        {
          (state.error || state.success) &&
          <p className="text-red-500">{state.message}</p>
        }
        <button onClick={handleClick} className="bg-gray-700 px-5 text-white text-center hover:scale-95 cursor-pointer rounded-md">
          Add
        </button>
      </div>
    </div>
  );
};

export default ReducerTodo;
