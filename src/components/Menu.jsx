import Category from "../Category"
import Card from "../components/Card"
import {useState,useEffect} from "react"
function Menu(props){
  const {onClick} = props
  const [isSelected ,setIsSelected] = useState(null)
  const [isMobile,setIsMobile] = useState(window.innerWidth < 900)
  useEffect(()=>{
    const handleResize = () =>{
      setIsMobile(window.innerWidth<900)
      
    }
    window.addEventListener("resize", handleResize)
    return()=> window.removeEventListener("resize",handleResize)
    
  },[])
  
    function handleSelect(index){
      setIsSelected(index)
      if (onClick){
        onClick(Category[index].name)
      }
    }
    
  return(
    <>
      <div>
      
      { !isMobile &&(
      <div className="flex mt-8 h-[250px] gap-10 justify-center items-center overflow-hidden">
      {
        Category.map((data,index)=>{
          return(
          <div key={index} className="h-[150px] w-[120px] p-2 bg-white shadow-lg rounded-lg  shadow-lg transform transition-transform hover:-translate-y-2 duration-600"
          
         onClick={()=>handleSelect(index)}
         style={{
           backgroundColor:isSelected === index ? "#BEBEBE" : "white",
           color:isSelected === index ? "white" : "black"
           
         }}
          >
          <Card {...data}/>
          </div>
          )
          
        })
      }
      </div>
      )}
      { isMobile &&(
      <div className="mt-8">
         <p className="text-[20px] font-bold mt-5">Scroll to see more options </p>
      <div className=" gap-5 overflow-x-auto flex px-2 ">
      {
        Category.map((data,index)=>{
          return(
          <div key={index} className="h-[150px] w-[120px] p-2 bg-white shadow-lg rounded-lg duration-300 shadow-lg my-3"
           onClick={()=>handleSelect(index)}
           style={{
             backgroundColor:isSelected === index ? "#BEBEBE" : "white",
             color:isSelected === index ? "white" : "black"
           }}
          >
          <Card {...data}/>
          </div>
          )
          
        })
      }
      
      </div>
    
      </div>
     
      
    
      )}
      
    </div>
    </>
    )
}

export default Menu