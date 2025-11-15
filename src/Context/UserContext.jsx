import React,{createContext} from "react"
import {useState} from "react"
import {food_items} from "../food.js"
export const dataContext = createContext()

function UserContext({children}){
  const [input,setInput] = useState("")
  const [cate,setCate] = useState(food_items)
  const data ={
    input,
    setInput,
    cate,
    setCate
    
  }
  return(
    <dataContext.Provider value={data}>
      {children}
    </dataContext.Provider>
    )
}
export default UserContext