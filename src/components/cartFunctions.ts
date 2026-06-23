'use client';
import useCartData from "@/hooks/useCart.hooks";
export const addToCart = ({ id, url, quantity, name, color, price }: { id: string, url: string, quantity: number, name: string, color: string, price: number }) => {
    const cart: any = useCartData();
    cart.add({
        id,
        url,
        quantity,
        name,
        color,
        price
    });
}

export const removeFromCart = ({ id }: { id: string }) => {
    const cart: any = useCartData();
    cart.rem(id);
}