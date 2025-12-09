import  { colors,shoes } from "../lib/constants";
import {useCart} from "../context/UseCart";
import { useState, useEffect } from "react";
import type { Shoe } from "../lib/constants";
import {motion,AnimatePresence} from 'motion/react'
import { getColorKey } from "../lib/constants";
const colorsVariants = {
  showFilters: {
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.1
    }
  },
  hideFilters: {
    transition: {
      staggerChildren: 0.02,
      staggerDirection: -1
    }
  }
};

const colorButtonVariants = {
  showFilters: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring" as const,
      stiffness: 400,
      damping: 25
    }
  },
  hideFilters: {
    scale: 0.8,
    opacity: 0,
    transition: {
      type: "spring" as const,
      stiffness: 400,
      damping: 25
    }
  }
};

const ulVariants = {
  showFilters: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.08
    }
  },
  hideFilters: {
    transition: {
      staggerChildren: 0.03,
      staggerDirection: -1
    }
  }
};

const liVariants = {
  showFilters: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring" as const,
      stiffness: 350,
      damping: 25
    }
  },
  hideFilters: {
    y: -10,
    opacity: 0,
    transition: {
      type: "spring" as const,
      stiffness: 350,
      damping: 20
    }
  }
};

type Filter = {type:'sort',value:string} | {type:'gender',value:string} | {type:'price',value:{min:number,max:number}} | {type:'color',value:string}
export default function Filters() {
    const { setDisplayShoes} = useCart();
    const [filters, setFilters] = useState<Filter[]>([])
    const [openSort, setOpenSort] = useState(true);
    const [openGender, setOpenGender] = useState(true);
    const [openPrice, setOpenPrice] = useState(true);
    const [openColor, setOpenColor] = useState(true);
    const handleFilterChange = (filter:Filter)=>{
      const isActive = typeof filter.value === 'object' ? 
      filters.some(f=>{
        if(f.type === filter.type && typeof f.value === 'object' && typeof filter.value === 'object'){
          return f.value.min === filter.value.min && f.value.max === filter.value.max
        }
        return false
      }) : 
      filters.some(f=>f.type === filter.type && f.value === filter.value)
      if(isActive){
        setFilters(perv=>perv.filter(f => f.type !== filter.type && f.value !== filter.value))
      }else{
        setFilters(perv=>[...perv.filter(f => f.type !== filter.type),filter])
      }
    }
    const handleApply = ()=>{
        let filteredShoes:Shoe[] = [...shoes]
        filters.map(filter => {
            if(filter.type === 'sort'){
                if(filter.value === 'lowToHigh'){
                    filteredShoes.sort((a:Shoe, b:Shoe) => a.price - b.price)
                }else{
                    filteredShoes.sort((a:Shoe, b:Shoe) => b.price - a.price)
                }
            }
            if(filter.type === 'gender'){
                    filteredShoes = filteredShoes.filter(shoe => shoe.gender === filter.value)
            }
            if(filter.type === 'price'){
                filteredShoes = filteredShoes.filter(shoe => shoe.price >= filter.value.min && shoe.price <= filter.value.max)
            }
            if(filter.type === 'color'){
                filteredShoes = filteredShoes.filter(shoe => shoe.colors.includes(filter.value))
            }
        })
        setDisplayShoes(filteredShoes)
    }
    const handleReset = ()=>{
        setFilters([])
        setDisplayShoes(shoes)
    }
    const isFilterOn = (type: Filter['type'], value: Filter['value']) =>
        type === 'price' && typeof value === 'object' ?
        filters.some(filter => 
        filter.type === type && 
        typeof filter.value === 'object' && 
        filter.value.min === value.min && 
        filter.value.max === value.max) :
        filters.some(filter => 
        filter.type === type && 
        filter.value === value)
        useEffect(() => {
            handleApply()
        }, [filters])
    return (
        <div className="flex flex-col gap-3 h-full w-full px-4 pr-0">
            <div className="flex justify-between items-center">
               <h2>Filters</h2>
               <button onClick={handleReset} className="font-inter text-white/80 text-sm">Clear</button>
            </div>
            <div className="flex flex-col gap-2 pl-4">
                <div>
                <h3 className="text-white flex justify-between items-center gap-2">Sort by <button onClick={() => setOpenSort(!openSort)} ><img src="/assets/icons/arrow.svg" alt="arrow" className={`${openSort ? 'rotate-180' : ''} transition-all duration-300 ease-in-out`} /></button></h3>
                <AnimatePresence>
                        {openSort && (
                            <motion.ul
                            variants={ulVariants}
                            initial="hideFilters"
                            animate="showFilters"
                            exit="hideFilters"
                            className="flex flex-col gap-1 font-inter text-sm text-white/80 overflow-hidden"
                            style={{ willChange: 'transform, opacity' }}
                            >
                            <motion.li
                                variants={liVariants}
                                className={`${isFilterOn('sort', 'lowToHigh') ? 'bg-white/10' : 'bg-black'} h-6 p-1`}
                            >
                                <button onClick={() => handleFilterChange({ type: 'sort', value: 'lowToHigh' })}>
                                Price: Low to High
                                </button>
                            </motion.li>

                            <motion.li
                                variants={liVariants}
                                className={`${isFilterOn('sort', 'highToLow') ? 'bg-white/10' : 'bg-black'} h-6 p-1`}
                            >
                                <button onClick={() => handleFilterChange({ type: 'sort', value: 'highToLow' })}>
                                Price: High to Low
                                </button>
                            </motion.li>
                            </motion.ul>
                        )}
                     </AnimatePresence>

                </div>
                <div>
                <h3 className="text-white flex justify-between items-center gap-2">Gender <button onClick={() => setOpenGender(!openGender)}><img src="/assets/icons/arrow.svg" alt="arrow" className={`${openGender ? 'rotate-180' : ''} transition-all duration-300 ease-in-out`} /></button></h3>
                <AnimatePresence>
                    {openGender && (
                        <motion.ul
                        variants={ulVariants}
                        initial="hideFilters"
                        animate="showFilters"
                        exit="hideFilters"
                        className="flex flex-col gap-1 font-inter text-sm text-white/80 overflow-hidden"
                        style={{ willChange: 'transform, opacity' }}
                        >
                        <motion.li
                            variants={liVariants}
                            className={`${isFilterOn('gender','men') ? 'bg-white/10' : 'bg-black'} h-6 p-1`}
                        >
                            <button onClick={() =>handleFilterChange({type:'gender',value:'men'})}>Men</button>
                        </motion.li>
                        <motion.li
                            variants={liVariants}
                            className={`${isFilterOn('gender','women') ? 'bg-white/10' : 'bg-black'} h-6 p-1`}
                        >
                            <button onClick={() =>handleFilterChange({type:'gender',value:'women'})}>Women</button>
                        </motion.li>
                        <motion.li
                            variants={liVariants}
                            className={`${isFilterOn('gender','both') ? 'bg-white/10' : 'bg-black'} h-6 p-1`}
                        >
                            <button onClick={() =>handleFilterChange({type:'gender',value:'both'})}>Unisex</button>
                        </motion.li>
                        </motion.ul>
                    )}
                </AnimatePresence>
                </div>
                <div>
                <h3 className="text-white flex justify-between items-center gap-2">Colors <img onClick={() => setOpenColor(!openColor)} className={`${openColor ? 'rotate-180' : ''} transition-all duration-300 ease-in-out`} src="/assets/icons/arrow.svg" alt="arrow" /></h3>
                <AnimatePresence>
                    {
                        openColor && (
                            <motion.ul
                            variants={colorsVariants}
                            initial="hideFilters"
                            animate="showFilters"
                            exit="hideFilters"
                            className="flex flex-wrap gap-2 w-3/4"
                            style={{ willChange: 'transform, opacity' }}
                            >
                            {
                                colors.map((color) =>(
                                    <motion.button
                                        onClick={() => handleFilterChange({ type: 'color', value: getColorKey(color) })}
                                        key={color}
                                        variants={colorButtonVariants}
                                        whileHover={{ scale: 1.15, transition: { duration: 0.2 } }}
                                        whileTap={{ scale: 0.9 }}
                                        style={{ backgroundColor: color, willChange: 'transform' }}
                                        className={`h-5 w-5 rounded-full ${isFilterOn('color', getColorKey(color)) && 'border-4 border-white'}`}/>
                                ))
                            }
                            </motion.ul>
                        )
                    }
                </AnimatePresence>
                </div>
                <div>
                    <h3 className="text-white flex justify-between items-center gap-2">Price range <button onClick={() => setOpenPrice(!openPrice)}><img src="/assets/icons/arrow.svg" alt="arrow" className={`${openPrice ? 'rotate-180' : ''} transition-all duration-300 ease-in-out`} /></button></h3>
                    <AnimatePresence>
                        {
                            openPrice && (
                                <motion.ul
                                variants={ulVariants}
                                initial="hideFilters"
                                animate="showFilters"
                                exit="hideFilters"
                                className="flex flex-col gap-1 font-inter text-sm text-white/80"
                                style={{ willChange: 'transform, opacity' }}
                                >
                                <motion.li variants={liVariants} className={`${isFilterOn('price',{min:0,max:50}) ? 'bg-white/10' : 'bg-black'} h-6 p-1`}><button onClick={() =>handleFilterChange({type:'price',value:{min:0,max:50}})}>Price: $0 - $50</button></motion.li>
                                <motion.li variants={liVariants} className={`${isFilterOn('price',{min:50,max:100}) ? 'bg-white/10' : 'bg-black'} h-6 p-1`}><button onClick={() =>handleFilterChange({type:'price',value:{min:50,max:100}})}>Price: $50 - $100</button></motion.li>
                                <motion.li variants={liVariants} className={`${isFilterOn('price',{min:100,max:150}) ? 'bg-white/10' : 'bg-black'} h-6 p-1`}><button onClick={() =>handleFilterChange({type:'price',value:{min:100,max:150}})}>Price: $100 - $150</button></motion.li>
                                <motion.li variants={liVariants} className={`${isFilterOn('price',{min:150,max:200}) ? 'bg-white/10' : 'bg-black'} h-6 p-1`}><button onClick={() =>handleFilterChange({type:'price',value:{min:150,max:200}})}>Price: $150 - $200</button></motion.li>
                                </motion.ul>
                            )
                        }
                    </AnimatePresence>
                </div>
            </div>
        </div>
    )
}
