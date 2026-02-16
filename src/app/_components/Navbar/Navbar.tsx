"use client"

import { CartContextProvider, useCart } from "@/context/cartContext";
import { signOut, useSession } from 'next-auth/react'
import Link from 'next/link'
import React from 'react'
import { useEffect, useState } from "react";
import { getUserWishlist } from "../../../WishlistAction/getUserWishlist.action";

export default function Navbar() {
  let { NumperOfItems } = useCart();

  const { data: session } = useSession();
  const [wishlistCount, setWishlistCount] = useState(0);

  // Fetch wishlist count
  async function fetchWishlistCount() {
    if (!session) return;
    const res = await getUserWishlist();
    if (res.data) {
      setWishlistCount(res.data.length);
    }
  }

  useEffect(() => {
    fetchWishlistCount();
  }, [session]);

  function logOut() {
    signOut({
      callbackUrl: "/Login"
    });
  }

  return (
    <nav className="bg-cyan-950 w-full text-amber-100 start-0 end-0 top-0 z-50">
      <div className="container w-full lg:w-[80%] p-2 mx-auto flex flex-col lg:flex-row justify-between items-center">
        
        <div className="left">
          <ul className='flex gap-3 lg:gap-6 items-center'>
            <li className='text-lg lg:text-2xl'><Link href="/"><i className="fa-solid fa-cart-arrow-down"></i> Fresh Cart</Link></li>
            <li><Link href="/">Home</Link></li>
            {session && (
              <>
                <li className='relative'>
                  <Link href="/Cart">Cart</Link>
                  {NumperOfItems > 0 && (
                    <span className='bg-white text-black rounded-lg flex justify-center items-center absolute -top-3 -end-3 w-5 h-5 text-xs'>
                      {NumperOfItems}
                    </span>
                  )}
                </li>

                {/* Wishlist Icon */}
                <li className='relative'>
                  <Link href="/wishlist">
                    <i className="fa-solid fa-heart text-white text-lg lg:text-xl"></i>
                  </Link>
                  {wishlistCount > 0 && (
                    <span className='bg-white text-black rounded-lg flex justify-center items-center absolute -top-3 -end-3 w-5 h-5 text-xs'>
                      {wishlistCount}
                    </span>
                  )}
                </li>
              </>
            )}
            <li><Link href="/Products">Products</Link></li>
            <li><Link href="/Categories">Categories</Link></li>
            <li><Link href="/Brands">Brands</Link></li>
          </ul>
        </div>

        <div className="right">
          <ul className='flex gap-3 items-center'>
            {!session ? (
              <>
                <li><i className="fa-brands fa-facebook-f"></i></li>
                <li><i className="fa-brands fa-twitter"></i></li>
                <li><i className="fa-brands fa-youtube"></i></li>
                <li><i className="fa-brands fa-instagram"></i></li>
                <li><i className="fa-brands fa-linkedin-in"></i></li>
                <li><Link href="/Login">Login</Link></li>
                <li><Link href="/Register">Register</Link></li>
              </>
            ) : (
              <>
                <li>Hello , {session?.user.name}</li>
                <li onClick={logOut} className='ms-3 cursor-pointer'>Signout</li>
              </>
            )}
          </ul>
        </div>

      </div>
    </nav>
  )
}
