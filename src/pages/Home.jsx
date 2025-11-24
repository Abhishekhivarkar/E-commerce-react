import Nav from "../components/Nav"
import Category from "../Category"
import Card from "../components/Card"
import {useState,useEffect} from "react"
import Menu from "../components/Menu"
import Food_Items_Card from "../components/Food_Items_Card"
import {food_items} from "../food.js"
import {useContext} from "react"
import {dataContext} from "../Context/UserContext"
import Cart_Card  from "../components/Cart_Card"
import { ImCross } from "react-icons/im";
import {useSelector} from "react-redux"
function Home(){
  let {cate,setCate,toggle,setToggle} = useContext(dataContext)
  let items = useSelector(state=>state.cart)
  function filter(category){
    if (category === "All"){
      setCate(food_items)
    }else{
      const filter_items = food_items.filter((item)=> (item.food_category===category))
      setCate(filter_items)
    }
  }
  function handleToggleCross(){
      setToggle(false)
    }
    let subTotal = items.reduce((total,item)=>
      total+item.price,0
    )
let deliveryFee;
let taxes;
if (subTotal === 0){
  deliveryFee = 0
  taxes = 0
}else{
  deliveryFee = 20
  taxes = 200
}

let total = deliveryFee + subTotal + taxes
  return(
    <div>
            <div className="z-50 bg-[rgba(0,0,0,0.7)] w-full h-screen fixed duration-500"
      style={{
        opacity:toggle ? 1 : 0,
        visibility: toggle ? "visible" : "hidden"
      }}
      >
        
        <div className="bg-white h-screen w-full sm:w-[600px] p-5 duration-500 fixed right-0 top-0 "
        style={{
          right:toggle ? "0%" : "-100%"
        }}
        >
          <div className="w-full flex justify-between items-center">
            <p className="text-green-600 font-bold">Order items</p>
          <ImCross onClick={handleToggleCross} className="hover:text-gray-500 cursor-pointer text-green-600"/>
          </div>
          
          
          {/*Cart_Card items */}
          
          <div className="h-full flex flex-col">
            <div className="flex-grow  overflow-auto">
          {
            items.map((data,id)=>{
              return(
              /* <Cart_Card {...data}/>*/
              <Cart_Card id={data.id}name={data.name} price={data.price} image={data.image}/>
             
     
              )
            })
          }
          </div>
          {
          items.length !== 0 ?
           <div >
               <div className="w-[90%] mx-auto mt-5">
                 
                
                 <div >
        <hr className="border border-black"></hr>
        <div className="mt-3 mb-3 flex flex-col gap-2">
        <div className="flex justify-between">
          <div>Subtotal</div>
          <div className="text-green-600">Rs{subTotal}/-</div>
        </div>
        
         <div className="flex justify-between">
          <div>Delivery Fee</div>
          <div className="text-green-600">Rs{deliveryFee}/-</div>
        </div>
        
        <div className="flex justify-between">
          <div>Taxes</div>
          <div className="text-green-600">Rs{taxes}/-</div>
        </div>
        </div>
        <hr className="border border-black"></hr>
      </div>
      <div className="w-[90%] mx-auto">
       <div className="flex justify-between items-center">
          <div className="font-bold text-2xl">Total</div>
          <div className="text-green-600">Rs{total}/-</div>
        </div>
        <button className="bg-green-400 hover:bg-green-600 cursor-pointer px-2 py-2 ml-auto w-full rounded-lg mt-4">Place order</button>
      </div>
    
      </div>
      
      </div>
          :
          
          <div className="min-h-screen flex flex-col gap-7 items-center justify-center">
            <img src="/Image/empty_cart.png"/>
            <div className="font-semibold text-4xl sm:text-6xl">No item added</div>
            </div>
          }
          
          
          
          </div>
          {/*Cart_card items */}
          
          
          
        </div>
      </div>
      <div className="bg-slate-200 w-full min-h-screen">
      <Nav/>
      <Menu onClick={(category)=>filter(category)}/>
      <div className="flex flex-cols justify-between ">
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg-grid-cols-4 max-w-6xl mx-auto gap-10 px-4 ">
      {cate.map((data,id)=>{
      return(
        <div key={id}>
          <Food_Items_Card id={data.id ?? id} image={data.food_image} name={data.food_name} category={data.food_category} type={data.food_type} quantity={data.food_quantity} price={data.price}/>
        </div>
        )
      })}
    </div>
    </div>
    </div>
      </div>
    
    )
}

export default Home