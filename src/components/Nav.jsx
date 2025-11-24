import { MdFastfood } from "react-icons/md";
import { IoBagHandleSharp } from "react-icons/io5";
import { ImCross } from "react-icons/im";
import { FaSearch } from "react-icons/fa";
import {useState,useContext,useEffect} from 'react'
import {dataContext} from "../Context/UserContext"
import {food_items} from "../food.js"
import {useSelector} from "react-redux"
function Nav(){
  let items = useSelector(state=>state.cart)
  
  const [isSelected,setIsSelected] = useState(null)
  let {input,setInput,cate,setCate,toggle,setToggle} = useContext(dataContext)
  
  function handleClick(index){
    setIsSelected(index)
    
  }
  useEffect(()=>{
    if (input.length === 0){
      setCate(food_items)
    }else{
   const newList =cate.filter((items)=>items.food_name.includes(input)||items.food_name.toLowerCase().includes(input))
   setCate(newList)
    }
  },[input])
    
    
  function handleToggle(){
      setToggle(true)
    }
  return(
    <>
      
      <div className="w-full h-[100px] z-0">
        <div className="flex items-center justify-around h-full [&>*]:shadow-lg">
          <div className="bg-white w-[60px] h-[60px] text-[40px] rounded-lg text-green-600 flex items-center justify-center hover:bg-green-400 duration-300" onClick={()=>handleClick(1)}
          style={{
          
            backgroundColor:isSelected === 1 ? "#BEBEBE" : "white",
            
          }}
          ><MdFastfood/></div>
          <form className="flex h-[60px] w-[200px] sm:w-[900px] px-4 gap-3 items-center bg-white rounded-lg"
          onSubmit={(e)=>e.preventDefault()}>
            <FaSearch className="text-green-600" 
            
            />
          <input className=" w-[130px] sm:w-[500px] rounded-lg  bg-white outline-none focus:outline-none placeholder-green-600"type="text" placeholder="Search" onChange={(e)=>setInput(e.target.value)} value={input}/>
          </form>
           <div className="w-[60px] h-[60px]"
           onClick={handleToggle}
           >
          <div className="bg-white w-[60px] h-[60px] text-[40px] rounded-lg text-green-600 flex items-center justify-center relative duration-300"
          onClick={()=>handleClick(2)}
          style={{
            backgroundColor: isSelected === 2 ? "#BEBEBE" : "white"
            
          }}
          
          
          >
            
           
            <span className="absolute top-0 right-2 text-[17px] font-bold"
          
          >{items.length}</span><IoBagHandleSharp
          
          />
          
          </div>
          </div>
          </div>
      
      </div>
    </>
    )
}

export default Nav