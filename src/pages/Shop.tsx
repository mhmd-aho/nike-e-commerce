import Navbar from "../components/Navbar";
import Filters from "../components/Filters";
import Card from "../components/Card";
import { useEffect, useState} from "react";
import { useCart } from "../context/UseCart";
import { AnimatePresence, motion } from "motion/react";

const filterVariants = {
  showFilters: {
    x: 0,
    opacity: 1,
    transition: {
      type: "spring" as const,
      stiffness: 300,
      damping: 30,
      mass: 0.8
    }
  },
  hideFilters: {
    x: -240,
    opacity: 0,
    transition: {
      type: "spring" as const,
      stiffness: 300,
      damping: 30,
      mass: 0.8
    }
  }
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1
    }
  }
};

export default function Shop() {
    const { displayShoes } = useCart();
    const [isMobile, setIsMobile] = useState(()=>window.innerWidth < 430)
    const [showFilters, setShowFilters] = useState(()=>isMobile ? false : true);
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 430)
        }
        window.addEventListener('resize', handleResize)
        return () => {
            window.removeEventListener('resize', handleResize)
        }
    }, [])
    return (
        <section className="h-screen bg-black ">
            <Navbar  />
            <div className="pt-12 overflow-hidden grid lg:grid-cols-5 sm:grid-cols-3 grid-cols-2 grid-rows-[1fr_12fr] lg:gap-x-2 sm:gap-x-1 h-screen lg:px-4 px-3">
                <div className="col-span-5 row-span-1 flex justify-between items-center">
                    <h1>Collection</h1>
                    <button onClick={() => setShowFilters(!showFilters)} className="flex justify-center items-center gap-2">
                        {!isMobile && <p className="text-white">{showFilters?'Hide':'Show'} filters</p>}
                        <img className="sm:h-6 sm:w-6 h-5 w-5" src="/nike-e-commerce/assets/icons/filters.svg" alt="filters" />
                    </button>
                </div>
                <AnimatePresence mode="wait">
                  {
                    showFilters && (
                        <motion.div
                            key="filters"
                            variants={filterVariants}
                            initial="hideFilters"
                            animate="showFilters"
                            exit="hideFilters"
                            className="sm:col-span-1 max-sm:col-span-2 row-start-2 h-full"
                            style={{ willChange: 'transform, opacity' }}
                        >
                            <Filters />
                        </motion.div>
                    )
                }
                </AnimatePresence>
                <motion.div 
                    layout
                    className={`${showFilters?'sm:col-span-4 max-sm:hidden':'sm:col-span-5 max-sm:col-span-2'} row-start-2 grid grid-cols-2 sm:grid-cols-3  w-full  lg:gap-8 gap-4 overflow-y-auto`}
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {
                        displayShoes.length === 0?
                        <h3 className="text-center">No shoes found</h3>:
                        displayShoes.map((shoe,index) => (  
                                <Card key={shoe.id+index} shoe={shoe} />
                        ))
                    }
                </motion.div>
            </div>
        </section>
    )
}
