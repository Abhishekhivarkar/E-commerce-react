import Nav from "../components/Nav"
import Category from "../Category"
import Card from "../components/Card"
import {useState,useEffect} from "react"
import Menu from "../components/Menu"
import Food_Items_Card from "../components/Food_Items_Card"
import {food_items} from "../food.js"
import {useContext} from "react"
import {dataContext} from "../Context/UserContext"
function Home(){
  let {cate,setCate} = useContext(dataContext)
  
  function filter(category){
    if (category === "All"){
      setCate(food_items)
    }else{
      const filter_items = food_items.filter((item)=> (item.food_category===category))
      setCate(filter_items)
    }
  }
  return(
    <div>
      <div className="bg-slate-200 w-full min-h-screen">
      <Nav/>
      <Menu onClick={(category)=>filter(category)}/>
      <div className="flex flex-cols justify-between ">
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg-grid-cols-4 max-w-6xl mx-auto gap-10 px-4 ">
      {cate.map((data,id)=>{
      return(
        <div key={id}>
          <Food_Items_Card image={data.food_image} name={data.food_name} category={data.food_category} type={data.food_type} quantity={data.food_quantity} price={data.price}/>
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