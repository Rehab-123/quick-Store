import { Link } from "react-router-dom";
import Cart from "./Cart";

export default function Header() {
  return (
    <div className="w-full flex justify-center border-b border-[#E7E5E0] bg-[#FAFAF8]/95 sticky top-0 z-30">
    <div className="container font-Work flex justify-between px-4 sm:px-6 lg:px-10 py-3 sm:p-3 lg:p-4 text-xl font-semibold">
        <Link to="/">QuickStore</Link> 
        <Cart/>
    </div>
  </div>
  )
}
