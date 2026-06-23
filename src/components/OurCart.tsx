'use client';
import { IoClose, IoTrashOutline } from "react-icons/io5";
import { FiMinus, FiPlus } from "react-icons/fi";
import useCartData from "@/hooks/useCart.hooks";
import Image from "next/image";
import { useRouter } from "next/navigation";

import toast from "react-hot-toast";
import useLanguage from "@/hooks/useLanguageModal";

const Cart = ({ showCart, setShowCart }: { showCart: boolean, setShowCart: (value: boolean) => void }) => {
    const cart: any = useCartData();
    const router = useRouter();
    const languageModal: any = useLanguage();
    // Calculate total price
    const total = cart.cartData.reduce((sum: any, item: any) => sum + ((item.price - ((item.price * item.discount) / 100)) * item.quantity), 0);
    const handleCheckout = async () => {

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/checkout`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    cartData: cart.cartData,
                }),
            });
            const result = await res.json();
            if (result.url) {
                router.push(result.url);
            }
        } catch (error) {
            return toast.error("Something Went Wrong");
        }
    }

    return (
        <div className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${showCart ? 'translate-x-0' : 'translate-x-full'}`}>
            <div className="p-4 h-full flex flex-col">
                <div className="flex justify-between items-center border-b pb-4">
                    <h2 className="text-xl font-bold">{languageModal.language ? 'Your Cart' : 'سلتك'}</h2>
                    <button
                        onClick={() => setShowCart(false)}
                        className="p-1 hover:bg-gray-100 rounded-full"
                    >
                        <IoClose className="text-2xl" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto py-4 space-y-6">
                    {cart.cartData.length === 0 ? (
                        <p className="text-center text-gray-500">{languageModal.language ? 'Your cart is empty' : 'سلتك فاضية'}</p>
                    ) : (
                        cart.cartData.map((item: any) => (
                            <div key={item.id} className="flex items-center gap-4 border-b pb-4">
                                {/* Left side: Quantity controls */}
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => {
                                            if (item.quantity > 1) {
                                                cart.updateQuantity(item.id, item.quantity - 1);
                                            } else {
                                                cart.rem(item.id);
                                            }
                                        }}
                                        className="p-1 hover:bg-gray-100 rounded-full"
                                    >
                                        <FiMinus className="text-lg" />
                                    </button>
                                    <span className="w-6 text-center">{item.quantity}</span>
                                    <button
                                        onClick={() => cart.updateQuantity(item.id, item.quantity + 1)}
                                        className="p-1 hover:bg-gray-100 rounded-full"
                                    >
                                        <FiPlus className="text-lg" />
                                    </button>
                                </div>

                                {/* Center: Product image */}
                                <div className="relative w-16 h-16 flex-shrink-0">
                                    <Image
                                        src={item.url}
                                        alt={item.name}
                                        fill
                                        unoptimized={true}
                                        priority={true}
                                        className="object-cover rounded"
                                    />
                                </div>

                                {/* Product info */}
                                <div className="flex-1">
                                    <h3 className="font-medium">{item.name}</h3>
                                    <p className="text-sm text-gray-500">{item.color}</p>
                                    <p className="font-medium">AED {(item.price - ((item.price * item.discount) / 100) * item.quantity).toFixed(2)}</p>
                                </div>

                                {/* Right side: Trash icon */}
                                <button
                                    onClick={() => cart.rem(item.id)}
                                    className="p-1 hover:bg-red-50 rounded-full text-red-500"
                                >
                                    <IoTrashOutline className="text-lg" />
                                </button>
                            </div>
                        ))
                    )}
                </div>

                <div className="border-t pt-4">
                    <div className="flex justify-between mb-4 font-medium">
                        <span>{languageModal.language ? 'Subtotal:' : 'المجموع الفرعي:'}</span>
                        <span>AED {total.toFixed(2)}</span>
                    </div>
                    <button
                        className={`w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition-colors ${cart.cartData.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                        disabled={cart.cartData.length === 0}
                        onClick={handleCheckout}
                    >
                        {languageModal.language ? 'Checkout' : 'الدفع'}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Cart;