import { FaArrowLeft } from "react-icons/fa6";
import { Link } from "react-router-dom";
import useCart from "../Store/productCart";
import { FiShoppingBag } from "react-icons/fi";
import {Formik , Form, Field, ErrorMessage} from "formik"
import * as Yup from "yup";

export default function Checkout() {
  let userSchema = Yup.object({
    name: Yup.string().min(3 , "Full name must be at least 3 characters").required("Name is required"),
    email: Yup.string().email("Enter a valid email address").required("Email is required"),
    phone: Yup.string().matches(/^\d+$/, "Enter a valid phone number (8-15 digits/symbols)").required("Phone is required"),
    address: Yup.string().min(10,"Shipping address must be at least 10 characters").required("Shipping is required")
  })
  const {cart , totalPrice} = useCart()
  const labelStyle = "mb-1.5 block text-sm font-medium text-[#1C1C1B]";
  const bottonStyle = "flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0F766E] text-sm font-semibold text-white transition-colors hover:bg-[#115E59] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
  return (
    <div className="w-full flex justify-center">
      <div className="container">
        {
          (cart.length === 0)? 
            <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
              <div className="rounded-[10px] border border-[#E7E5E0] bg-white p-8">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F5F5F0] text-[#78716C]">
                  <FiShoppingBag className="w-6 h-6"/>
                </div>
                <h1 className="text-xl font-bold text-[#1C1C1B]">Your cart is empty</h1>
                <p className="mt-1.5 text-sm text-[#57534E]">Add at least one product before proceeding to checkout.</p>
                <Link to="/" className="mt-6 inline-flex h-10.5 items-center gap-2 rounded-lg bg-[#0F766E] px-5 text-sm font-semibold text-white 
                transition-colors hover:bg-[#115E59]">
                  <FaArrowLeft/>
                <h2>Browse Products</h2>
                </Link>
              </div>
            </div>
          : 
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10">
              <Link to="/" className="flex items-center gap-1.5 text-sm font-medium text-[#57534E] transition-colors hover:text-[#1C1C1B]">
                <FaArrowLeft/>
                <h3>Back to Catalog</h3>
              </Link>
              <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#1C1C1B] mb-6">Checkout</h1>
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <Formik initialValues={{name:"" , email:"" , phone:"" , address:""}} onSubmit={()=>{}} validationSchema={userSchema}>
                    {({errors , touched }) => (
                    <Form className="space-y-5 rounded-[10px] border border-[#E7E5E0] bg-white p-6">
                      <h2 className="text-base font-semibold text-[#1C1C1B]">Customer Details</h2>
                      <div>
                            <label htmlFor="name" className={labelStyle}>Full Name</label>
                            <Field type="text" id="name" placeholder = "Ahmed Hassan" 
                            className={`w-full rounded-lg border bg-white px-3.5 text-sm text-[#1C1C1B] placeholder:text-[#78716C] 
                              focus:outline-none h-10.5  ${(errors.name && touched.name)? " border-[#DC2626] focus:ring-2 focus:border-[#DC2626] focus:ring-[#DC2626]/20" 
                              : "border-[#E7E5E0] focus:border-[#0F766E] focus:ring-[#0F766E]/20"} `} name="name"/>
                            <ErrorMessage name="name" component="p" className="mt-1.5 text-xs font-medium text-[#DC2626]"/>
                      </div>
                      <div>
                            <label htmlFor="email" className={labelStyle}>Email Address</label>
                            <Field type="email" id="email" placeholder="ahmed@example.com"
                            className={`w-full rounded-lg border bg-white px-3.5 text-sm text-[#1C1C1B] placeholder:text-[#78716C] 
                              focus:outline-none h-10.5  ${(errors.email && touched.email)? " border-[#DC2626] focus:ring-2 focus:border-[#DC2626] focus:ring-[#DC2626]/20" 
                              : "border-[#E7E5E0] focus:border-[#0F766E] focus:ring-[#0F766E]/20"} `} name="email"/>
                            <ErrorMessage name="email" component="p" className="mt-1.5 text-xs font-medium text-[#DC2626]"/>
                      </div>
                      <div>
                            <label htmlFor="phone" className={labelStyle}>Phone Number</label>
                            <Field type="tel" id="phone" placeholder="+201001234567"
                            className={`w-full rounded-lg border bg-white px-3.5 text-sm text-[#1C1C1B] placeholder:text-[#78716C] 
                              focus:outline-none h-10.5  ${(errors.phone && touched.phone)? " border-[#DC2626] focus:ring-2 focus:border-[#DC2626] focus:ring-[#DC2626]/20" 
                              : "border-[#E7E5E0] focus:border-[#0F766E] focus:ring-[#0F766E]/20"} `} name="phone"/>
                            <ErrorMessage name="phone" component="p" className="mt-1.5 text-xs font-medium text-[#DC2626]"/>
                      </div>
                      <div>
                            <label htmlFor="address" className={labelStyle}>Shipping Address</label>
                            <Field as = "textarea" id="address" placeholder="15 Tahrir Street, Dokki, Giza" rows={3}
                            className={`w-full rounded-lg border bg-white px-3.5 text-sm text-[#1C1C1B] placeholder:text-[#78716C] focus:outline-none 
                            focus:ring-2 ${(errors.address && touched.address)? "border-[#DC2626] focus:ring-2 focus:border-[#DC2626] focus:ring-[#DC2626]/20" 
                              : "border-[#E7E5E0] focus:border-[#0F766E] focus:ring-[#0F766E]/20"}  py-2.5`}
                             name="address"></Field>
                            <ErrorMessage name="address" component="p" className="mt-1.5 text-xs font-medium text-[#DC2626]"/>
                      </div>
                      <button className={bottonStyle} type="submit">Place Order</button>
                    </Form>
                    )}
                  </Formik>
                </div>
                <div className="lg:col-span-5">
                  <div className="rounded-[10px] border border-[#E7E5E0] bg-white p-6">
                    <h2 className="text-base font-semibold text-[#1C1C1B]">Order Summary</h2>
                    <ul className="mt-4 divide-y divide-[#E7E5E0]">
                    {
                cart.filter((el , index)=>cart.findIndex((item)=> item.id == el.id ) === index)
                  .map((el)=>{
                    const qty = cart.filter((item)=>el.id == item.id).length;
                    const qtyPrice = qty * el.price;
                    return(
                        <li className="flex items-start justify-between gap-4 py-3">
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#1C1C1B]">{el.title}
                              <span className="tabular-nums text-[#57534E]"> ×  {qty}</span>
                            </p>
                            <p className="tabular-nums text-xs text-[#57534E]">${el.price} each</p>
                          </div>
                          <p className="tabular-nums shrink-0 text-sm font-semibold text-[#1C1C1B]">${(qtyPrice).toFixed(2)}</p>
                        </li>
                    )
                        })
                    }
                    </ul>
                    <div className="mt-4 flex items-center justify-between border-t border-[#E7E5E0] pt-4">
                      <p className="text-sm font-medium text-[#57534E]">Total</p>
                      <p className="tabular-nums text-xl font-bold text-[#1C1C1B]">${(totalPrice()).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              </div>
          </div>
        }
      </div>
    </div>
  )
}
