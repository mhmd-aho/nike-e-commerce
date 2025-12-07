import { tv } from "tailwind-variants"
import { motion } from "motion/react"
interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
    children: React.ReactNode
    type: "primary" | "secondary" 
}

export default function Button({children, type, ...props}: ButtonProps) {
    const button = tv({
        base: "font-inter font-medium w-full",
        variants: {
            type:{
                primary: "bg-accent text-white py-2 px-4 rounded-lg ",
                secondary: "bg-transparent text-accent border border-accent py-2 px-4 rounded-lg",
            }
        }
    })
    return (
        <motion.button whileTap={{ scale: 0.9 }} whileHover={{ scale: 1.1 }} className={button({type: type})} {...props}>
            {children}
        </motion.button>
    )
}