import { tv } from "tailwind-variants"
import { motion } from "motion/react"
interface ButtonProps {
    children: React.ReactNode
    type: "primary" | "secondary"
    onClick?: () => void
}

export default function Button({children, type, onClick}: ButtonProps) {
    const button = tv({
        base: "font-inter font-medium w-full shadow-lg",
        variants: {
            type:{
                primary: "bg-accent text-white py-2 px-4 rounded-lg ",
                secondary: "bg-transparent text-accent border border-accent py-2 px-4 rounded-lg",
            }
        }
    })
    return (
        <motion.button onClick={onClick} whileTap={{ scale: 0.9,y:1 }} whileHover={{ scale: 1.05,y:-2 }} transition={{type:'spring',stiffness:300,damping:13}} className={button({type: type})}>
            {children}
        </motion.button>
    )
}