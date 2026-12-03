import { create } from 'zustand'
import { type Product } from './productsApi'
import { persist } from 'zustand/middleware'

export type Cart = {
    cart: Product[]
    setCart: (product: Product) => void
    remove:(id:number)=>void
    decrease:(id:number)=>void
    totalPrice : ()=>number
    clearCart:()=>void
    qty: (id:number)=>number
}

const useCart = create<Cart>()(
    persist(
        (set , get) => ({
            cart: [],
            setCart: (product) =>set((state) => ({cart: [...state.cart, product]})),
            remove: (id) =>set((state) => ({cart: state.cart.filter((el)=>el.id != id) })),
            decrease: (id) => set((state) => {
                const index = state.cart.findIndex((el)=> el.id == id)
                if (index === -1) return state
                return{cart: state.cart.filter((_,i)=> i !== index)}}),
            totalPrice: () => {return get().cart.reduce((total, el) => total + el.price, 0);},
                clearCart: () =>set((state) => ({cart: []})),
                qty: (id)=>{return get().cart.filter((el)=>(el.id === id)).length}
                
        })
            ,
                { name: "quickstore-cart"}
        )
    );


export default useCart;
