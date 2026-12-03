import { FiShoppingBag } from "react-icons/fi";
import { MdClose } from "react-icons/md";
import useCart, { type Cart } from "../Store/productCart";
import { FaRegTrashAlt } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { FiMinus } from "react-icons/fi";
import { useNavigate } from "react-router-dom";


export default function Cart() {
  const {cart  , setCart , remove , decrease , totalPrice , qty} = useCart();
  const navigation = useNavigate();

  return (
    <div>
          <div className="drawer drawer-end font-Work">
          <input id="my-drawer-1" type="checkbox" className="drawer-toggle" />

          <div className="drawer-content">
            <label
              htmlFor="my-drawer-1"
              className="px-4 py-2 rounded-lg flex items-center gap-2 bg-[#0F766E] text-sm text-white hover:bg-[#115E59] cursor-pointer"
            >
              <FiShoppingBag />
              <h5>Cart</h5>
              <div className="rounded bg-white/20 px-1.5 py-0.5 text-xs font-semibold">
                <p>{cart.length}</p>
              </div>
            </label>
          </div>

          <div className="drawer-side z-50">
            <label
              htmlFor="my-drawer-1"
              aria-label="close sidebar"
              className="drawer-overlay"
            ></label>

            <div className="bg-[#FAFAF8] min-h-full w-full md:w-100  lg:w-100 flex flex-col">
              <div className="flex items-center justify-between border-b border-[#E7E5E0] bg-white px-5 py-4 sticky top-0 z-30">
                <div className="flex items-center gap-2">
                  <FiShoppingBag className="text-[#0F766E]"/>
                  <h2 className="text-base font-semibold text-[#1C1C1B]">Your Cart</h2>
                </div>
                <label htmlFor="my-drawer-1" className="rounded-lg p-1.5 text-[#57534E] transition-colors hover:bg-[#F5F5F0] hover:text-[#1C1C1B] 
                              focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]" aria-label="close sidebar" >
                <MdClose className=" h-5 w-5" aria-hidden="true"/>
                </label>
              </div>
              {(cart.length == 0)? 
              <div className="flex h-full flex-col items-center justify-center p-5 text-center grow">
                  <div className="mb-3 rounded-full bg-[#F5F5F0] p-3.5 text-[#78716C]">
                    <FiShoppingBag className="h-6 w-6"/>
                  </div>
                  <p className="text-sm font-medium text-[#1C1C1B]">Your cart is empty</p>
                  <p className="mt-1 text-xs text-[#57534E]">Add items from the catalog to start an order.</p>
              </div>
              :
              <ul className="flex-1 overflow-y-auto p-5 space-y-3">
                {
                cart.filter((el , index)=>cart.findIndex((item)=> item.id == el.id ) === index)
                  .map((el)=>{
                  return(
                  <li key={el.id} className="flex gap-3.5 rounded-[10px] border border-[#E7E5E0] bg-white p-3">
                    <img src={el.thumbnail} className="h-16 w-16 shrink-0 rounded-md bg-[#F5F5F0] object-contain p-1"/>
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-medium text-[#1C1C1B]">{el.title}</p>
                        <button className="shrink-0 rounded p-1 text-[#78716C] transition-colors hover:bg-[#FEE2E2] hover:text-[#B91C1C] focus:outline-none 
                        focus-visible:ring-2 focus-visible:ring-[#0F766E]" onClick={()=>remove(el.id)}>
                          <FaRegTrashAlt className="h-4 w-4"/>
                        </button>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <p className="text-sm font-semibold text-[#1C1C1B]">{el.price}</p>
                        <div className="flex items-center rounded-lg border border-[#E7E5E0] bg-[#FAFAF8]">
                          <button className="flex h-7 w-7 items-center justify-center text-[#57534E] transition-colors hover:text-[#1C1C1B]"
                            >
                            <FiMinus className="h-3.5 w-3.5" onClick={()=>{decrease(el.id)}}/>
                          </button>
                          <p className="min-w-8 text-center text-xs font-semibold text-[#1C1C1B]">{qty(el.id)}</p>
                          <button className="flex h-7 w-7 items-center justify-center text-[#57534E] transition-colors hover:text-[#1C1C1B]"
                            onClick={()=>{setCart(el)}}>
                            <FaPlus className="h-3.5 w-3.5"/>
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                  )})
                }
              </ul>
}
              
              <div className="border-t border-[#E7E5E0] bg-white p-5 sticky bottom-0 z-30">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-sm font-medium text-[#57534E]">Subtotal</h2>
                  <p className="tabular-nums text-lg font-bold text-[#1C1C1B]">${(totalPrice()).toFixed(2)}</p>
                </div>
                <label
                  htmlFor="my-drawer-1"
                  aria-label="close sidebar"
                    onClick={() => {
                      if (cart.length > 0) {navigation("/checkout")}
                    }}
                    className={`h-11 w-full rounded-lg text-sm font-semibold
                      flex items-center justify-center transition-colors
                      ${
                        cart.length > 0
                          ? "bg-[#0F766E] text-white hover:bg-[#115E59] cursor-pointer"
                          : "cursor-not-allowed bg-[#E7E5E0] text-[#78716C]"
                      }`}
                  >Proceed to Checkout</label>
              </div>
            </div>
          </div>
        </div>   
    </div>
  )
}
