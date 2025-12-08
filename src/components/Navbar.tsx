import Searchbar from "./Searchbar";
import MobileNav from "./MobileNav";
import { Link, useLocation } from "react-router-dom";
import { useState,useEffect } from "react";
import Cart from "./Cart";
import { useCart } from "../context/UseCart";
import Favorite from "./Favorite";
import {motion,AnimatePresence} from 'motion/react'
const popupVariants = {
    showPopup: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring" as const,
            stiffness: 400,
            damping: 28,
            mass: 0.8
        }
    },
    hidePopup: {
        opacity: 0,
        y: -20,
        transition: {
            type: "spring" as const,
            stiffness: 400,
            damping: 28,
            mass: 0.8
        }
    }
};
export default function Navbar() {
    const {isCartOpen, setIsCartOpen,cartItems} = useCart();
    const [isMobile, setIsMobile] = useState(window.innerWidth < 780);
    const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isFavoriteOpen, setIsFavoriteOpen] = useState(false);
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 780)
        }
        window.addEventListener('resize', handleResize)
        return () => {
            window.removeEventListener('resize', handleResize)
        }
    }, [])
    const location = useLocation();
    const path = location.pathname;
    return (
        <nav className="fixed top-0 left-0 w-full bg-black flex items-center justify-between p-2 sm:h-12 h-10 z-50">
            <Link to="/" className="w-1/4 h-full">
                <img src="/nike-e-commerce/assets/icons/logo.svg" alt="Nike Logo" className="sm:h-6 h-4 w-auto" />
            </Link>
            {
                !isMobile && (
                        <ul className="flex space-x-6">
                            <Link to="/" className={`transition-all duration-200 px-4 py-1  rounded-full font-inter text-white hover:text-white/80 ${path === "/"  && "bg-white/20" }`}>Home</Link>
                            <Link to="/shop" className={`transition-all duration-200 px-4 py-1  rounded-full font-inter text-white hover:text-white/80 ${path === "/shop" && "bg-white/20"}`}>Shop</Link>
                            <Link to="/about" className={`transition-all duration-200 px-4 py-1  rounded-full font-inter text-white hover:text-white/80 ${path === "/about" && "bg-white/20 "}`}>About</Link>
                        </ul>
                )
            }
            <div className="flex items-center sm:gap-4 gap-2 h-full">
                <Searchbar isMobile={isMobile} setIsSearchOpen={setIsSearchOpen} isSearchOpen={isSearchOpen} setIsCartOpen={setIsCartOpen} setIsMobileNavOpen={setIsMobileNavOpen} setIsFavoriteOpen={setIsFavoriteOpen} />
                <div className="flex items-center gap-2 h-full">
                    <img src='/nike-e-commerce/assets/icons/mdi_heart-outline.svg' onClick={() =>{
                        if(!isFavoriteOpen){
                            setIsMobileNavOpen(false);
                            setIsSearchOpen(false)
                            setIsCartOpen(false)
                        }
                        setIsFavoriteOpen(prev => !prev)}} alt="Favorites" className="sm:h-5 h-4 w-auto" />
                        <AnimatePresence mode="wait">
                            {isFavoriteOpen && (
                                <motion.div
                                    key="favorite"
                                    variants={popupVariants}
                                    initial="hidePopup"
                                    animate="showPopup"
                                    exit="hidePopup"
                                    className="absolute sm:top-12 top-10 right-0 sm:w-96 w-full sm:h-96 h-[calc(100vh-2rem)] overflow-hidden"
                                    style={{ willChange: 'transform, opacity' }}
                                >
                                    <Favorite />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    <button className="relative" onClick={() =>{ 
                        if(!isCartOpen){
                            setIsFavoriteOpen(false)
                            setIsMobileNavOpen(false);
                            setIsSearchOpen(false)
                        }
                        setIsCartOpen(prev => !prev)}}>
                        <img src="/nike-e-commerce/assets/icons/cart.svg" alt="Shopping Cart" className="sm:h-5 h-4 w-auto" />
                        {
                        cartItems.length > 0 && (
                            <div  className="sm:w-4 sm:h-4 w-3 h-3 bg-accent rounded-full border-2 border-black absolute sm:-top-1.5 sm:-right-1.5 -top-1 -right-1 flex justify-center items-center ">
                                <p className="sm:text-xs text-[8px] font-inter ">{cartItems.length}</p>
                            </div>
                        )
                    }
                    </button>
                    <AnimatePresence mode="wait">
                        {isCartOpen && (
                            <motion.div
                                key="cart"
                                variants={popupVariants}
                                initial="hidePopup"
                                animate="showPopup"
                                exit="hidePopup"
                                className="absolute sm:top-12 top-10 right-0 sm:w-96 w-full sm:h-96 h-[calc(100vh-2rem)] overflow-hidden"
                                style={{ willChange: 'transform, opacity' }}
                            >
                                <Cart />
                            </motion.div>
                        )}
                    </AnimatePresence>
                    {
                        isMobile && (
                            <button onClick={() =>{
                                if(!isMobileNavOpen){
                                    setIsFavoriteOpen(false)
                                    setIsSearchOpen(false)
                                    setIsCartOpen(false)
                                }
                                setIsMobileNavOpen(prev => !prev)
                            }}>
                                <img src="/nike-e-commerce/assets/icons/humber.svg" alt="Menu" className="h-3 w-auto" />
                            </button>
                        )
                    }
                    <AnimatePresence mode="wait">
                        {isMobileNavOpen && (
                            <motion.div
                                key="mobilenav"
                                variants={popupVariants}
                                initial="hidePopup"
                                animate="showPopup"
                                exit="hidePopup"
                                className="absolute top-10 right-0 w-full h-[calc(100vh-2rem)] overflow-hidden"
                                style={{ willChange: 'transform, opacity' }}
                            >
                                <MobileNav />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </nav>
    )
}
