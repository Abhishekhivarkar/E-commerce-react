import image1 from "../assets/image1.avif"
import { LuLeafyGreen } from "react-icons/lu";
import { TbMeat } from "react-icons/tb";
import {useDispatch} from "react-redux"
import {addItem} from "../Redux/Slice"
import {useState} from "react"

function Food_Items_Card({image,name,category,type,quantity,price,id}){
  const dispatch = useDispatch()
 const [addedToCart,setAddedToCart] = useState(false)
 
 function AddItem(){
   dispatch(addItem({id:id,name:name,category:category,type:type,quantity:quantity,price:price,image:image}))
   
 }
 

  return(
    <>
      <div className="rounded-lg w-[250px] h-[330px] p-3 bg-white "
      
      >
      <img src={image} className="h-[200px] object-cover w-full overflow-hidden rounded-lg"/>
    
        <p className="mt-1 font-bold">{name}</p>
        <div className="flex justify-between w-full">
          <div className="font-semibold">Rs.{price}</div>
          <div className="flex gap-1 items-center font-semibold">
          {
            type === "veg" ? <LuLeafyGreen className="text-green-600"/> : <TbMeat className="text-red-600"/>
          }
          <div>{type}</div>
          </div>
        </div>
        <button className="mt-1 bg-green-500 rounded-lg px-2 py-2 w-[100%] font-bold hover:bg-green-600  cursor-pointer" 
        onClick={AddItem}
        >Add to cart</button>
      </div>
    </>
    )
}

export default Food_Items_Card