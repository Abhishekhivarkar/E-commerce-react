import image1 from "../assets/image1.avif"
import { LuLeafyGreen } from "react-icons/lu";
import { TbMeat } from "react-icons/tb";
function Food_Items_Card({image,name,category,type,quatity,price}){
  
  return(
    <>
      <div className="rounded-lg w-[250px] h-[330px] p-3 bg-white ">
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
        <button className="mt-1 bg-green-500 rounded-lg px-2 py-2 w-[100%] font-bold ">Add To Cart</button>
      </div>
    </>
    )
}

export default Food_Items_Card