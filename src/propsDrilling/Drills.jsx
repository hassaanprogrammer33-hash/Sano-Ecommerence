import React, { createContext, useState } from 'react'
import { users } from './data'

import List from './List';

export const Context = createContext()

const Drills = () => {
  const[data,setData] = useState(users);

  const removeData = (ClickId)=>{
  let newData = data.filter((item,index)=>{
    return item.id !== ClickId
  })
  setData(newData);

}

  return (
    <Context.Provider value={removeData}>
    {

      data.map((item,index)=>{
        return <List item={item}/>
        
      })
    }
    </Context.Provider>
  )
}

export default Drills
