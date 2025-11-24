import image1 from "../assets/image1.avif"
import { FaTrashAlt } from "react-icons/fa";
import { useDispatch } from "react-redux"
import { removeItem, increaseQty, decreaseQty } from "../Redux/Slice"

function Cart_Card({ name, image, id, price, quantity }) {

  let dispatch = useDispatch()

  function increase() {
    dispatch(increaseQty(id))
  }

  function decrease() {
    dispatch(decreaseQty(id))
  }

  return (
    <>
      <div className="h-[120px] mt-5 shadow-lg sm:p-3 p-1">
        <div className="flex justify-between items-center">

          <div className="flex sm:gap-8 gap-4 items-center">
            <img
              src={image}
              className="sm:h-[100px] sm:w-[200px] w-[80px] h-[70px] rounded-lg object-cover overflow-hidden"
            />

            <div>
              <div>{name}</div>

              <div className="flex flex-grow justify-center border border-green-600 rounded-lg">
                <div
                  className="w-full flex items-center justify-center rounded-tl-lg rounded-bl-lg hover:bg-green-200 cursor-pointer"
                  onClick={decrease}
                >-</div>

                <div className="bg-gray-200 w-full flex justify-center">
                  {quantity}
                </div>

                <div
                  className="w-full rounded-tr-lg rounded-br-lg flex justify-center hover:bg-green-200 cursor-pointer"
                  onClick={increase}
                >+</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-around h-[100px] items-center">
            <p>₹{price * quantity}/-</p>
            <FaTrashAlt
              className="text-red-400 cursor-pointer hover:text-red-600"
              onClick={() => dispatch(removeItem(id))}
            />
          </div>

        </div>
      </div>
    </>
  )
}

export default Cart_Card
