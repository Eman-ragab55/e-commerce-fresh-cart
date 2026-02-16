"use client"
import { addToCart } from "../../../CartAction/addToCart.action";
import { Button } from "../../../components/ui/button";
import { toast } from "sonner";
import { CartContextProvider, useCart } from "../../../context/cartContext";
import { useContext } from "react";

export default function AddBtn({ id }: { id: string }) {

    const { NumperOfItems, setNumperOfItems } = useCart()

    async function addProductToCart(id: string) {
        const res = await addToCart(id)
        console.log(res);


        if (res.status === "success") {
            toast.success(res.message, {
                duration: 4000,
                description: "top-center"

            })

            setNumperOfItems(NumperOfItems + 1)

        }
        else {
            toast.error(res.message, {
                duration: 4000,
                description: "top-center"
            })
        }



    }

    return (
        <>
            <Button onClick={() => addProductToCart(id)} className=" bg-cyan-950 w-full text-amber-100 hover:bg-cyan-900 w-full">
                Add To Cart
            </Button>
        </>
    )
    
};