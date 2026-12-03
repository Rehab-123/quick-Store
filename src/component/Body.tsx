import { IoIosSearch } from "react-icons/io";
import Cards from "./Cards";
import { useEffect, useState } from "react";
import { useAllProducts} from "../Store/productsApi";
import { IoMdRefresh } from "react-icons/io";

export default function Body() {
    const [category , setCategory] = useState("")
    const [search , setSearch] = useState("")
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const AllProducts = useAllProducts()

            useEffect(()=>{
            const timer = setTimeout(()=>{
                setDebouncedSearch(search)
            } , 400)
            return () => clearTimeout(timer);
        },[search]) 

            if (AllProducts.isPending) return 'Loading...'
            if (AllProducts.error) return 'An error has occurred'

            const filterProduct = AllProducts.data?.products.filter((el)=>{
                const matchCategory = category === "" || el.category === category
                const matchSearch = el.title.toLocaleLowerCase().includes(debouncedSearch.toLocaleLowerCase())
                return matchCategory && matchSearch
            })
            const display = (category == "")? filterProduct.slice(0,20) : filterProduct

            const onReset = ()=>{
                setCategory("")
                setSearch("")
            }
    return (
        <div className="w-full px-4 py-8 sm:px-6 lg:px-10 flex justify-center">
            <div className="container font-Work flex flex-col gap-6.5">
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-bold text-[#1C1C1B]">Product Catalog</h1>
                    <p className="text-sm text-[#57534E]">Browse items, filter by category, and add to your cart.</p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="relative">
                    <IoIosSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-xl text-[#78716C]" />
                    <input
                        value={search} onChange={((e)=>setSearch(e.target.value))} 
                        type="search"
                        placeholder="Search products..."
                        className="h-10.5 w-full rounded-lg border border-[#E7E5E0] bg-white pr-3.5 pl-10 text-sm text-[#1C1C1B] placeholder:text-[#78716C]
                        focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/20 focus:outline-none flex grow"
                    />
                </div>
                    <select value={category} onChange={((e)=>setCategory(e.target.value))} 
                        className="h-10.5 w-full rounded-lg border border-[#E7E5E0] bg-white px-3.5 text-sm text-[#1C1C1B] focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/20 focus:outline-none sm:w-56">
                        <option value="">All Categories</option><option value="beauty">Beauty</option>
                        <option value="fragrances">Fragrances</option><option value="furniture">Furniture</option>
                        <option value="groceries">Groceries</option><option value="home-decoration">Home Decoration</option>
                        <option value="kitchen-accessories">Kitchen Accessories</option><option value="laptops">Laptops</option>
                        <option value="mens-shirts">Mens Shirts</option><option value="mens-shoes">Mens Shoes</option>
                        <option value="mens-watches">Mens Watches</option><option value="mobile-accessories">Mobile Accessories</option>
                        <option value="motorcycle">Motorcycle</option><option value="skin-care">Skin Care</option>
                        <option value="smartphones">Smartphones</option><option value="sports-accessories">Sports Accessories</option>
                        <option value="sunglasses">Sunglasses</option><option value="tablets">Tablets</option>
                        <option value="tops">Tops</option><option value="vehicle">Vehicle</option>
                        <option value="womens-bags">Womens Bags</option><option value="womens-dresses">Womens Dresses</option>
                        <option value="womens-jewellery">Womens Jewellery</option><option value="womens-shoes">Womens Shoes</option>
                        <option value="womens-watches">Womens Watches</option>
                        </select>
                        {(category != "" || search != "")?
                            <button className="flex h-10.5 items-center justify-center gap-1.5 rounded-lg border border-[#E7E5E0]
                            bg-white px-3.5 text-sm font-medium text-[#57534E] transition-colors hover:bg-[#F5F5F0] hover:text-[#1C1C1B] 
                            focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]" onClick={onReset}>
                                <IoMdRefresh/>
                                Reset Filters
                            </button> : ""}

                </div>
                <Cards products={display} onReset={onReset} />  
            </div>
            </div>
    )
}
