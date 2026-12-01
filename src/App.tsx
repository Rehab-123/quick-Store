import { BrowserRouter, Route, Routes } from "react-router-dom";
import Products from "./Pages/Products";
import Checkout from "./Pages/Checkout";
import Header from "./component/Header";

export default function App() {
  return (
    <div className="w-full bg-[#FAFAF8] h-dvh text-[#1C1C1B] overflow-auto" data-theme="light">
      <BrowserRouter>
          <Header/>
          <Routes>
            <Route path='/' element={<Products/>}/>
            <Route path='/checkout' element={<Checkout/>}/>
          </Routes>
      </BrowserRouter>
    </div>
  )
}
