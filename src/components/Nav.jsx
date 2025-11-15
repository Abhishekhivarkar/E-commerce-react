import { MdFastfood } from "react-icons/md";
import { IoBagHandleSharp } from "react-icons/io5";
import { ImCross } from "react-icons/im";
import { FaSearch } from "react-icons/fa";
import {useState,useContext,useEffect} from 'react'
import {dataContext} from "../Context/UserContext"
import {food_items} from "../food.js"
function Nav(){
  
  const [toggle,setToggle] = useState(false)
  const [isSelected,setIsSelected] = useState(null)
  let {input,setInput,cate,setCate} = useContext(dataContext)
  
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
    
    function handleToggleCross(){
      setToggle(false)
    }
    function handleToggle(){
      setToggle(true)
    }
    
  
  return(
    <>
      <div className="z-50 bg-[rgba(0,0,0,0.7)] w-full h-full fixed duration-500"
      style={{
        opacity:toggle ? 1 : 0,
        visibility: toggle ? "visible" : "hidden"
      }}
      >
        
        <div className="bg-white h-full w-[300px] p-5 duration-500 fixed"
        style={{
          left:toggle ? "0%" : "-100%"
        }}
        >
          <div className="w-full flex justify-end">
          <ImCross onClick={handleToggleCross}/>
          </div>
          
        </div>
      </div>
      <div className="w-full h-[100px] z-0">
        <div className="flex items-center justify-around h-full [&>*]:shadow-lg">
          <div className="bg-white w-[60px] h-[60px] text-[40px] rounded-lg text-green-600 flex items-center justify-center hover:bg-green-400 duration-300" onClick={()=>handleClick(1)}
          style={{
          
            backgroundColor:isSelected === 1 ? "#BEBEBE" : "white",
            
          }}
          ><MdFastfood/></div>
          <form className="flex h-[60px] w-[200px] sm:w-[600px] px-4 gap-3 items-center bg-white rounded-lg"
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
          
          >0</span><IoBagHandleSharp
          
          />
          
          </div>
          </div>
          </div>
      
      </div>
    </>
    )
}

export default Nav