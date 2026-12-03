import { FaPlus } from "react-icons/fa6";
import useCart from "../Store/productCart";
import type { Product } from "../Store/productsApi";
import { Toaster , toast } from "react-hot-toast";

export default function Cards({products , onReset}: {products:Product[] , onReset:()=>void}) {
    const {setCart ,qty} = useCart()
  return (
    <div className="w-full flex justify-center mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <div className= {`container font-Work ${(products.length == 0)? "flex justify-center" : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"}`}>
            {(products.length == 0)?
                <div className="rounded-[10px] border border-[#E7E5E0] bg-white px- py-14 w-full flex flex-col justify-center items-center">
                    <p className="text-base font-semibold text-[#1C1C1B]">No products match your filters</p>
                    <p className="mt-1 text-sm text-[#57534E]">Try a different search term or reset your active filters.</p>
                    <button className="mt-4 flex items-center rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
                    onClick={onReset}
                    >Reset Filters</button>
                </div>
            :
                products?.map((el)=>(
                    <div key={el.id} className="flex flex-col rounded-[10px] border border-[#E7E5E0] bg-white p-4 
                    transition-colors hover:border-[#D6D3CD]">
                        <div className="mb-3 flex h-44 items-center justify-center overflow-hidden 
                        rounded-md bg-[#F5F5F0] p-3">
                            <img src={el.thumbnail} className="w-full h-full object-contain"/>
                        </div>
                        <h3 className="mb-2 self-start rounded-full bg-[#F0FDFA] px-2.5 py-0.5 text-[11px] font-medium text-[#0F766E]">{el.category}</h3>
                        <p className="mb-2 line-clamp-2 min-h-[2.6rem] text-[15px] leading-snug font-semibold text-[#1C1C1B]">{el.title}</p>
                        <div className="mb-3 flex items-baseline justify-between">
                            <h2 className="tabular-nums text-base font-bold text-[#1C1C1B]">{el.price}$</h2>
                            {
                                (qty(el.id) > 0)? 
                                    <p className="tabular-nums text-xs font-medium text-[#57534E]">{qty(el.id)} in cart</p>
                                : ""
                            }
                        </div>
                        <button className="flex h-9.5 w-full items-center justify-center gap-1.5 rounded-lg text-[13px] font-semibold text-white 
                        transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2 bg-[#0F766E] 
                        hover:bg-[#115E59]" onClick={()=>{
                            setCart(el) ;
                            toast.success(`Added "${el.title}" to Cart`);
                        }}>
                            <FaPlus/>
                            <p> Add to Cart</p>
                        </button>
                    </div>
            ))}
        </div>
        <Toaster position="bottom-right" reverseOrder={false}/>
    </div>
  )
}

