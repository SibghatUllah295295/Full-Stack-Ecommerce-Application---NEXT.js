import { create } from 'zustand';

interface CartItem {
    id: string;
    url: string;
    quantity: number;
    name: string;
    color: string;
    price: number;
    discount: number;
}

interface CartState {
    cartData: CartItem[];
    add: (data: Omit<CartItem, 'quantity'>, quant: number) => void;
    rem: (id: string) => void;
    updateQuantity: (id: string, newQuantity: number) => void;
    clear: () => void;
}

const useCartData = create<CartState>((set) => ({
    cartData: [],

    // Add item to cart or increase quantity if exists
    add: (data, quant) => set((state) => {
        const existingItemIndex = state.cartData.findIndex(item => item.id === data.id);

        if (existingItemIndex >= 0) {
            // Item exists - update quantity
            const updatedCart = [...state.cartData];
            updatedCart[existingItemIndex] = {
                ...updatedCart[existingItemIndex],
                quantity: updatedCart[existingItemIndex].quantity
            };
            return { cartData: updatedCart };
        }

        // New item - add to cart
        return {
            cartData: [
                ...state.cartData,
                {
                    id: data.id,
                    url: data.url,
                    quantity: quant,
                    name: data.name,
                    color: data.color,
                    price: data.price,
                    discount: data.discount,
                }
            ]
        };
    }),

    // Remove item by ID
    rem: (id) => set((state) => ({
        cartData: state.cartData.filter((item) => item.id !== id)
    })),

    // Update specific item's quantity
    updateQuantity: (id, newQuantity) => set((state) => ({
        cartData: state.cartData.map(item =>
            item.id === id ? { ...item, quantity: newQuantity } : item
        )
    })),

    // Clear entire cart
    clear: () => set({ cartData: [] })
}));

export default useCartData;