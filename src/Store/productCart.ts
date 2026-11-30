import { create } from 'zustand'
import { type Product } from './productsApi'
import { persist } from 'zustand/middleware'

export type Cart = {
    cart: Product[]
    setCart: (product: Product) => void
    remove:(id:number)=>void
    decrease:(id:number)=>void
}

const useCart = create<Cart>()(
    persist(
        (set) => ({
            cart: [],
            setCart: (product) =>set((state) => ({cart: [...state.cart, product]})),
            remove: (id) =>set((state) => ({cart: state.cart.filter((el)=>el.id != id) })),
            decrease: (id) => set((state) => {
                const index = state.cart.findIndex((el)=> el.id == id)
                if (index === -1) return state
                return{
                    cart: state.cart.filter((_,i)=> i !== index)
                }
        })
        }),
        { name: "quickstore-cart"}
    )
);


export default useCart;
