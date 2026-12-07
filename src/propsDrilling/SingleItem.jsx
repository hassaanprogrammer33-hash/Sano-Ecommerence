import React, { useContext } from "react";
import { Context } from "./Drills";


const SingleItem = ({username,age,id}) => {
   
  let remove = useContext(Context);
  return (
    <>
      {
        <div className="flex flex-col items-center justify-center gap-3">
            <div className="flex item-center gap-3 text-xl">
 
          <h1>{username}</h1>
          <p>{age}</p>
            </div>
            <div className="">


          <button onClick={()=>remove(id)} className="px-3 text-lg cursor-pointer hover:scale-95 rounded-md border border-gray-500 bg-gray-600 text-black">Delete</button>
            </div>
        </div>
      }
    </>
  );
};

export default SingleItem;
