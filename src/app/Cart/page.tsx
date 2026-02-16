"use client";

import React, { useEffect, useState } from "react";
import { getUserCart } from "../../CartAction/getUserCart.action";
import Image from "next/image";
import { removeCartItem } from "../../CartAction/removeCartitem.action";
import { toast } from "sonner";
import { updateCartItem } from "../../CartAction/updateCartitem.action";
import { Button } from "@/components/ui/button";
import { clearCart as clearCartAction } from "../../CartAction/clearCart.action";
import { ProductCartType } from "../../types/cart.type";
import { useContext } from "react";
import { CartContext } from "@/context/cartContext";

import Link from "next/link";



export default function Cart() {
  const { NumperOfItems, setNumperOfItems } = useContext(CartContext)!
  const [currentID, setCurrentID] = useState('')
  const [loading, setLoading] = useState(true)
  const [updateLoading, setUpdateLoading] = useState(false)
  const [disableFlag, setDisableFlag] = useState(false)
  const [products, setProducts] = useState([])
  const [totalPrice, setTotalPrice] = useState(0)
  const [cartID, setCartID] = useState("")
  async function getUserCartProducts() {

    const res = await getUserCart()

    if (res.status == "success") {
      setProducts(res.data.products)
      setLoading(false)
      setTotalPrice(res.data.totalCartPrice)
      setCartID(res.cartId);

    } else {
      setLoading(false)
    }

  }
  async function removeProductFromCart(id: string) {
    setDisableFlag(true)
    const res = await removeCartItem(id)
    if (res.status == "success") {
      toast.success("product is removed successfully", {
        position: "top-center",
        duration: 2000
      })
      let sum = 0
      res.data.products.forEach((prod: ProductCartType) => {
        sum += prod?.count
      });
      setNumperOfItems(sum)
      setProducts(res.data.products)
      setDisableFlag(false)
      getUserCartProducts()
    } else {
      toast.error("product can't be removed now", {
        position: "top-center",
        duration: 2000
      })
      setDisableFlag(false)
    }


  }
  async function UpdateProductCart(id: string, count: string, sign: string) {
    setCurrentID(id)
    setUpdateLoading(true)
    setDisableFlag(true)
   let res = await updateCartItem(id, Number(count))
    if  (res.status == "success") {
      setDisableFlag(false)
      setUpdateLoading(false)
      toast.success("product is updated successfully", {
        position: "top-center",
        duration: 2000
      })
      setProducts(res.data.products)
      getUserCartProducts()
    } else {
      setDisableFlag(false)
      setUpdateLoading(false)
      toast.error("product can't be updated now", {
        position: "top-center",
        duration: 2000
      })

    }
    if (sign == "+") {
      setNumperOfItems(NumperOfItems + 1)
    } else if (sign == "-") {
      setNumperOfItems(NumperOfItems - 1)
    }
  }
async function ClearCart() {
  setLoading(true);
  setDisableFlag(true);

  try {
    const res = await clearCartAction(); // استخدم الاسم اللي استوردته
    if (res.message === "success") {
      setProducts([]);
    }
  } catch (error) {
    console.error(error);
    // ممكن تضيف toast أو رسالة خطأ للمستخدم
  } finally {
    setLoading(false);
    setDisableFlag(false);
  }
}
  useEffect(() => {
    getUserCartProducts()
  }, [])
  return (
    <>
      {loading ? <div className="spinner">
        <div className="bounce1 "></div>
        <div className="bounce2 "></div>
        <div className="bounce3 "></div>
      </div> : products.length > 0 ? <div className='w-3/4 mx-auto my-5'>
        <Button disabled={disableFlag} onClick={() => ClearCart()} className='disabled:bg-slate-700 bg-cyan-950 text-white my-3 block ms-auto'>Clear Cart</Button>
        <h2 className='text-2xl text-cyan-950 font-semibold text-center mb-4'>Total Price : {totalPrice}EGP</h2>
        <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
          <table className="w-full text-sm text-left rtl:text-right text-body">
            <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
              <tr>
                <th scope="col" className="px-16 py-3">
                  <span className="sr-only">Image</span>
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Product
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Qty
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Price
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {products.map((prod: ProductCartType) => {
                return <tr key={prod.product._id} className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium">
                  <td className="p-4">
                    <Image src={prod.product.imageCover} alt={prod.product.title} width={96} height={96} />
                  </td>
                  <td className="px-6 py-4 font-semibold text-heading">
                    {prod.product.title}
                  </td>
                  <td className="px-6 py-4">
                    <form className="max-w-xs mx-auto">
                      {/* <label for="counter-input-1" className="sr-only">Choose quantity:</label> */}
                      <div className="relative flex items-center">
                        <button disabled={disableFlag} onClick={() => UpdateProductCart(prod.product._id, `${prod.count - 1}`, "-")} type="button" id="decrement-button-1" data-input-counter-decrement="counter-input-1" className="disabled:bg-slate-600 disabled:text-white flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6">
                          <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14" /></svg>
                        </button>
                        {currentID == prod.product._id ? updateLoading ? <i className='fas fa-spinner fa-spin'></i> : <span className='mx-2'>{prod.count}</span>
                          : <span className='mx-2'>{prod.count}</span>}
                        <button disabled={disableFlag} onClick={() => UpdateProductCart(prod.product._id, `${prod.count + 1}`, "+")} type="button" id="increment-button-1" data-input-counter-increment="counter-input-1" className="disabled:bg-slate-600 disabled:text-white flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6">
                          <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-7 7V5" /></svg>
                        </button>
                      </div>
                    </form>
                  </td>
                  <td className="px-6 py-4 font-semibold text-heading">
                    {prod.price * prod.count} EGP
                  </td>
                  <td className="px-6 py-4">
                    <button disabled={disableFlag} onClick={() => removeProductFromCart(prod.product._id)} className="disabled:text-slate-800 font-medium text-red-600 hover:underline cursor-pointer">Remove</button>
                  </td>
                </tr>

              })}

            </tbody>
          </table>
        </div>
        <Button className='bg-cyan-950 text-white my-5 block ms-auto'>
          <Link href={`/checkout/${cartID}`}>Checkout</Link></Button>
      </div> : <h1 className='text-2xl text-cyan-950 text-center cursor-pointer'>NO products in your cart</h1>}

    </>
  )
}
