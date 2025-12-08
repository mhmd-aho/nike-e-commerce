import { Link } from "react-router-dom";
import { getColor } from "../lib/constants";
import {motion} from 'motion/react';
import { useState} from "react";
interface Shoe {
    name: string,
    description: string,
    colors: string[],
    price: number,
    gender: string,
    src: string,
    id: string
}

const imgVariants = {
    hover: { 
        scale: 1.8, 
        y: 70, 
        opacity: 0.5, 
        transition: { 
            duration: 0.4, 
            ease: [0, 0, 0.58, 1] as const
        } 
    },
    noHover: { 
        scale: 1, 
        y: 0, 
        opacity: 1, 
        transition: { 
            duration: 0.4, 
            ease: [0.42, 0, 0.58, 1] as const
        } 
    },
};

const textVariants = {
    hover: { 
        opacity: 0, 
        scale: 0.95,
        y: -10,
        transition: { 
            duration: 0.3, 
            ease: [0.34, 1.56, 0.64, 1] as const
        } 
    },
    noHover: { 
        opacity: 1, 
        scale: 1,
        y: 0,
        transition: { 
            duration: 0.3, 
            ease: [0.34, 1.56, 0.64, 1] as const
        } 
    },
    
};
export default function Card({shoe}: {shoe: Shoe}) {
    const [isHovered, setIsHovered] = useState(false)
    let name:string = shoe.name
    if (name.length > 15) {
        name = name.slice(0, 15) + '...'
    }
    const [loaded, setLoaded] = useState(false)
    return (
           <Link onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} to={`/product/${shoe.id}`} className="relative w-full h-72 sm:h-80 lg:h-96 shadow-xl flex flex-col overflow-hidden origin-right">
                    <motion.div 
                        variants={imgVariants} 
                        animate={isHovered ? 'hover' : 'noHover'} 
                        className="relative sm:h-3/5 h-1/2 w-full overflow-hidden"
                        style={{ willChange: 'transform, opacity' }}
                    >
                        {
                            !loaded && (
                                <div className="absolute inset-0 bg-white/5 animate-pulse"/>
                            )
                        }
                        <img loading="lazy" onLoad={() => setLoaded(true)} src={shoe.src} alt={shoe.name} className={`w-full h-full object-cover object-center ${loaded ? 'opacity-100' : 'opacity-0'} `} />
                    </motion.div>
                    <motion.div 
                        variants={textVariants} 
                        animate={isHovered ? 'hover' : 'noHover'} 
                        className="sm:h-2/5 h-1/2 flex flex-col justify-baseline items-baseline gap-1 p-2 overflow-hidden"
                        style={{ willChange: 'transform, opacity', pointerEvents: isHovered ? 'none' : 'auto' }}
                    >
                        <h3>{name}</h3>
                        <div className="flex justify-between items-center gap-2">
                            <p className='text-white/80'>colors:</p>
                            <div className="flex gap-1">
                                {shoe.colors.map((color) => (
                                    <span key={color} className="sm:w-5 sm:h-5 w-4 h-4 rounded-full" style={{ backgroundColor: getColor(color) }}></span>
                                ))}
                            </div>
                        </div>
                        <h4>{shoe.price}$</h4>
                    </motion.div>
                </Link>
    )
}