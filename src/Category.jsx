import { TiThSmallOutline } from "react-icons/ti";
import { MdFreeBreakfast } from "react-icons/md";
import { FaPizzaSlice } from "react-icons/fa";
import { FaHamburger } from "react-icons/fa";
import { BiSolidDish } from "react-icons/bi";
import { TbSoupFilled } from "react-icons/tb";
import { GiNoodles } from "react-icons/gi";
const Category = [
  {
    id:1,
    name:"All",
    image:<TiThSmallOutline/>,
  },
    {
    id:2,
    name:"Breakfast",
    image:<MdFreeBreakfast/>,
  },
      {
    id:3,
    name:"Soups",
    image:<TbSoupFilled/>,
  },
    {
    id:4,
    name:"Noodle",
    image:<GiNoodles/>,
  },
    {
    id:5,
    name:"Main Course",
    image:<BiSolidDish/>,
  },
    {
    id:6,
    name:"Pizza",
    image:<FaPizzaSlice/>,
  },
    {
    id:7,
    name:"Burger",
    image:<FaHamburger/>,
  }
  
  ]
  
  export default Category