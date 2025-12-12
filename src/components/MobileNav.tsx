import { Link } from "react-router-dom";
import {motion} from 'motion/react'
const navVariants = {
    showNav: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.08
    }
  },
  hideNav: {
    transition: {
      staggerChildren: 0.03,
      staggerDirection: -1
    }
  }
}
const liVariants = {
    showNav: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 350,
        damping: 25
      }
    },
    hideNav: {
      y: -10,
      opacity: 0,
      transition: {
        type: "spring" as const,
        stiffness: 350,
        damping: 20
      }
    }
  };
export default function MobileNav({setIsMobileNavOpen}: {setIsMobileNavOpen: (value: boolean) => void}) {
    return (
        <nav className="p-2 h-full bg-white ">
            <motion.ul variants={navVariants} initial="hideNav" animate="showNav" className="flex flex-col gap-2 text-2xl text-black font-inter">
                <motion.li variants={liVariants}><Link onClick={()=>setIsMobileNavOpen(false)} to="/">Home</Link></motion.li>
                <motion.li variants={liVariants}><Link onClick={()=>setIsMobileNavOpen(false)} to="/shop">Shop</Link></motion.li>
                <motion.li variants={liVariants}><Link onClick={()=>setIsMobileNavOpen(false)} to="/about">About</Link></motion.li>
            </motion.ul>
        </nav>
    )
}