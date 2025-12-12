import Navbar from "../components/Navbar";
import { shoes, getColor } from "../lib/constants";
import Button from "../components/Button";
import { useMemo, useState } from "react";
import { useCart } from "../context/UseCart";
import { useParams } from "react-router-dom";
import { motion } from "motion/react";

export default function Product() {
    const { cartItems, setCartItems, setIsCartOpen,setFavoriteItems,favoriteItems } = useCart();
    const [selectedSize, setSelectedSize] = useState<number>()
    const [sizeError, setSizeError] = useState(false)
    const { id } = useParams();
    const shoe = shoes.find((shoe) => shoe.id === id);
    const shoeInCart = useMemo(() => cartItems.find((item) => item.id === shoe?.id && item.size === selectedSize), [cartItems, selectedSize, shoe])
    const existingFavoriteIndex = useMemo(()=>favoriteItems.some((item) => item.name === shoe?.name),[favoriteItems,shoe])
    const sizes = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45]
    if (!shoe) {
        return (
            <section className="h-screen bg-black flex justify-center items-center">
                <Navbar />
                <h1 className="text-white text-2xl">Product not found</h1>
            </section>
        )
    }
    
    const addToCart = () => {
        if (!selectedSize) {
            setSizeError(true)
            setTimeout(() => setSizeError(false), 2000)
            return
        }
        setIsCartOpen(true)
        setCartItems(prevItems => {
            const existingItemIndex = prevItems.findIndex(
                (item) => item.id === shoe.id && item.size === selectedSize
            )
            
            if (existingItemIndex !== -1) {
                const newItems = [...prevItems]
                newItems[existingItemIndex] = {
                    ...newItems[existingItemIndex],
                    quantity: newItems[existingItemIndex].quantity + 1
                }
                return newItems
            } else {
                return [...prevItems, { 
                    id: shoe.id,
                    name: shoe.name,
                    price: shoe.price,
                    src: shoe.src,
                    description: shoe.description,
                    colors: shoe.colors,
                    gender: shoe.gender,
                    quantity: 1, 
                    size: selectedSize
                }]
            }
        })
    }
    const addToFavorite = () => {
        if(existingFavoriteIndex){
         return   
        }
        setFavoriteItems(prev => [...prev, shoe])   
    }
    return (
        <motion.section initial={{ opacity: 0,scale:0.9 }} animate={{ opacity: 1,scale:1 }} exit={{ opacity: 0,scale:0.9 }} transition={{duration:0.3,ease:'easeOut'}} className="h-[calc(100vh-2.5rem)] lg:h-[calc(100vh-3rem)] sm:h-[calc(150vh-3rem)]  lg:mt-12 mt-10 bg-black overflow-hidden">
            <div className="relative flex flex-col lg:flex-row justify-center items-center lg:gap-12 h-full">
                <div className="aspect-square lg:h-96  max-lg:w-full h-auto overflow-hidden">
                    <img className="h-full w-full object-cover object-center" src={shoe.src} alt={shoe.name} />
                </div>
                <div className="flex flex-col lg:gap-4 gap-2 lg:w-1/4 w-full p-2">
                    <h1>{shoe.name}</h1>
                    <div className="flex flex-col lg:gap-1 gap-0.5">
                        <p className="text-white/80">{shoe.description}</p>
                        <h4 className="text-white text-xl">${shoe.price}</h4>
                    </div>
                    <div className="flex flex-col lg:gap-1 gap-0.5">
                        <p className="text-white/80">Colors:</p>
                        <div className="flex gap-1">
                            {shoe.colors.map((color) => (
                                <span key={color} className="lg:w-6 lg:h-6 w-5 h-5 border border-black rounded-full" style={{ backgroundColor: getColor(color) }}></span>
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-col lg:gap-1 gap-0.5">
                        <p className="text-white/80">Sizes:</p>
                        {sizeError && (
                            <p className="text-red-500 text-sm animate-pulse">Please select a size</p>
                        )}
                        <div className="flex gap-1 flex-wrap">
                            {sizes.map((size) => (
                               <button 
                                    key={size}
                                    onClick={() => setSelectedSize(size)} 
                                    className={`px-5 py-1 rounded-xl transition-colors ${
                                        selectedSize === size 
                                            ? 'bg-black text-white border-2 border-white' 
                                            : 'bg-white text-black hover:bg-black hover:text-white'
                                    }`}
                                >
                                 <p>{size}</p>
                               </button> 
                            ))}
                        </div>
                    </div>
                    <div className="flex justify-start items-center lg:gap-4 gap-2">
                        <Button onClick={addToCart} type="primary">{shoeInCart ? "Added" : "Buy Now"}</Button>
                        <Button onClick={addToFavorite} type="secondary">{existingFavoriteIndex ? "Added" : "Add to favorite"}</Button>
                    </div>
                </div>
            </div>
        </motion.section>
    )
}