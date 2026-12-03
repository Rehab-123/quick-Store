import { useMutation, useQuery, type UseQueryResult } from "@tanstack/react-query";
import axios from "axios";


export type Product = {
    id: number;
    title: string;
    description: string;
    price: number;
    thumbnail: string;
    category: string;
    rating: number;
};
export type ProductsResponse = {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
};

const getAll = async(): Promise<ProductsResponse>=>{
    const res = await axios.get<ProductsResponse>("https://dummyjson.com/products?limit=0")
    return res.data
}
    export const useAllProducts = (): UseQueryResult<ProductsResponse>=>(
    useQuery({
    queryKey: ["products"],
    queryFn: getAll })
      )

const getProducts = async(): Promise<ProductsResponse>=>{
    const res = await axios.get<ProductsResponse>("https://dummyjson.com/products?limit=20")
    return res.data
}
    export const useProducts = (): UseQueryResult<ProductsResponse>=>(
    useQuery({
    queryKey: ["products"],
    queryFn: getProducts })
      )


export const searchQuery = (query:string)=>(
    useQuery({
    queryKey: ["products" , "search]" , query],
    queryFn: async()=>{
        const res = await axios.get(`https://dummyjson.com/products/search?q=${query}`)
        return res.data
    }
}))

type category = [string]

const getCategories  = async(): Promise<category[]>=>{
    const res = await axios.get<category[]>("https://dummyjson.com/products/category-list")
    return res.data
}
export const categoriesQuery = (): UseQueryResult<category[]>=>(
    useQuery({
    queryKey: [""],
    queryFn: getCategories
})
)



export const FilterCategoriesQuery =(category:string)=>(
    useQuery({
    queryKey: ["products" , category],
    queryFn:  async()=>{
      const url = category
        ? `https://dummyjson.com/products/category/${category}`
        : "https://dummyjson.com/products?limit=20";
        const res = await axios.get(url)
        return res.data

    }
})
)