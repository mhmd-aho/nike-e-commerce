import Button from "./Button";
import { useCart } from "../context/UseCart";
import { useState } from "react";
export default function Cart() {
    const [isCheckout, setIsCheckout] = useState(false);
    const {cartItems, setCartItems} = useCart();
    const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)
    
    const deleteItem = (id: string, size: number) => {
        setCartItems(prevItems => prevItems.find(item => item.id === id && item.size === size)?.quantity === 1 ? prevItems.filter(item => !(item.id === id && item.size === size)) : prevItems.map(item => item.id === id && item.size === size ? {...item, quantity: item.quantity - 1} : item))
    }
        return (
            <>
            {
                isCheckout?(
                    <div className="w-full h-full flex items-center justify-center bg-white  shadow-xl sm:rounded-lg">
                            <h2 className="text-black">THANK YOU FOR YOUR ORDER</h2>
                    </div>
                ):(
                    <div className="bg-white shadow-xl sm:rounded-lg h-full flex flex-col">
                <div className="p-4 border-b border-black/10">
                    <h2 className="text-black font-bold text-lg">Cart</h2>
                </div>
            {cartItems.length === 0 ? (
                <div className="flex-1 flex items-center justify-center p-8">
                    <p className="text-black/60 text-center">Your cart is empty</p>
                </div>
            ) : (
                <>
                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {cartItems.map((item) => (
                            <div key={`${item.id}-${item.size}`} className="flex items-center gap-3 border-b border-black/10 pb-3">
                                <div className="w-20 h-20 overflow-hidden rounded">
                                    <img 
                                        src={item.src} 
                                        alt={item.name} 
                                        className="w-20 h-20 object-cover object-center"
                                    />
                                </div>
                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-black font-medium text-sm">{item.name}</h3>
                                        <p className="text-black/60 text-xs">Size: {item.size}</p>
                                        <p className="text-black font-semibold text-sm">${item.price}</p>
                                    </div>
                                </div>
                                <div className="flex">
                                    <p>({item.quantity})</p>
                                    <button onClick={()=>deleteItem(item.id,item.size)}><img src="/assets/icons/trash.svg" alt="trash" className="h-5" /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="p-4 border-t border-black/10 space-y-3">
                        <div className="flex justify-between items-center">
                            <h3 className="text-black font-bold">Total</h3>
                            <h4 className="text-black font-bold text-lg">${total.toFixed(2)}</h4>
                        </div>
                        <Button
                        onClick={()=>{
                            setTimeout(()=>{
                                setIsCheckout(true);setCartItems([])
                            },300)
                        }} type="primary">Checkout</Button>
                    </div>
                </>
            )}
        </div>
                )
            }
            </>
    )
}
