import React, { useContext, useRef } from "react";
import { AppContent, useGlobal } from "../useContext/AppProvider";

const RefBasic = () => {

  const{type,setType} = useGlobal();
  console.log(type);


  const heading = useRef();
  let colors = ["a", "b", "c", "d", "e", "f", 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

  const generateColor = ()=>{
    let random = Math.random() * colors.length;
    let floor = Math.floor(random);
    return floor;

  }

  const handleClick = () => {
    let hex = "#";
    for (let i = 0; i < 6; i++) {
      hex += colors[generateColor()];
    }
    heading.current.style.backgroundColor = hex;
  };

  return (
    <>
      <div className="flex flex-col gap-3 items-center my-5">
        <h2 ref={heading} className="p-10 rounded-md text-3xl text-medium tex-gray-100">
          Salam
        </h2>
        <button
          onClick={handleClick}
          className="px-5 py-2 hover:scale-95 cursor-pointer bg-gray-800 text-white text-center rounded-md"
        >
          Change
        </button>
      </div>
    </>
  );
};

export default RefBasic;
