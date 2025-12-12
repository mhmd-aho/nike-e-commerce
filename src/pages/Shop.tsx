import Filters from "../components/Filters";
import Card from "../components/Card";
import { useEffect, useState} from "react";
import { useCart } from "../context/UseCart";
import { AnimatePresence, motion } from "motion/react";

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
        <motion.section 
            initial={{ opacity: 0}} 
            animate={{ opacity: 1}}  
            exit={{ opacity: 0}} 
            transition={{ duration: 0.5, ease: 'easeOut' }} 
            className="h-screen bg-black overflow-hidden"
        >
            <div className="h-full flex flex-col pt-12 lg:px-4 px-3">
                <div className="shrink-0 flex justify-between items-center pb-4">
                    <h1>Collection</h1>
                    <button onClick={() => setShowFilters(!showFilters)} className="flex justify-center items-center gap-2">
                        {!isMobile && <p className="text-white">{showFilters ? 'Hide' : 'Show'} filters</p>}
                        <img className="sm:h-6 sm:w-6 h-5 w-5" src="/assets/icons/filters.svg" alt="filters" />
                    </button>
                </div>
                <div className='flex-1 flex sm:gap-2 overflow-hidden'>
                    <AnimatePresence>
                            <motion.div
                                initial={false}
                                animate={showFilters ? 
                                  { width: isMobile ? '100%' : '20%', 
                                    opacity: 1,
                                  transition:{
                                    opacity:{duration:0.3,ease:'easeOut'},
                                    width:{duration:0.1,ease:'easeOut'}
                                  } } : 
                                  { width: 0, 
                                    opacity: 0,
                                    transition:{
                                      opacity:{duration:0.1,ease:'easeOut'},
                                      width:{duration:0.3,ease:'easeOut'}
                                    } }}                      
                                
                                className="h-full overflow-y-auto"
                            >
                                <Filters />
                            </motion.div>
                    </AnimatePresence>
                    <motion.div 
                        layout
                        className='flex-1 overflow-y-auto'
                    >
                        {displayShoes.length === 0 ? (
                            <div className="flex justify-center items-center h-full">
                                <h3 className="text-center text-gray-400">No shoes found</h3>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:gap-4 gap-2 pb-4">
                                {displayShoes.map((shoe) => (
                                    <Card key={shoe.id} shoe={shoe} />
                                ))}
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>
        </motion.section>
    )
}