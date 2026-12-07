import React from 'react'
import SingleItem from './SingleItem'

const List = ({item}) => {
  return (
    <div>
      <SingleItem {...item}/>
    </div>
  )
}

export default List
