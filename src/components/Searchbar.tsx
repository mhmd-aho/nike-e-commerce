import { useMemo, useState, useEffect } from "react";
import shoes from "../lib/constants";
import { Link } from "react-router-dom";
import {motion,AnimatePresence} from 'motion/react';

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

export default function Searchbar({
  isMobile,
  setIsSearchOpen,
  isSearchOpen,
  setIsCartOpen,
  setIsMobileNavOpen,
  setIsFavoriteOpen,
}: {
  isMobile: boolean;
  setIsSearchOpen: (value: boolean) => void;
  isSearchOpen: boolean;
  setIsCartOpen: (value: boolean) => void;
  setIsMobileNavOpen: (value: boolean) => void;
  setIsFavoriteOpen: (value: boolean) => void;
}) {
  const [shoe, setShoe] = useState<string>("");

  const searchResult = useMemo(() => {
    if (shoe === "") {
      return [];
    }
    return shoes.filter((s) => {
      if (s.name.toLowerCase().includes(shoe.toLowerCase())) {
        return s;
      }
      return null;
    });
  }, [shoe]);

  useEffect(() => {
    if (!isMobile && shoe) {
      setIsCartOpen(false);
      setIsMobileNavOpen(false);
      setIsFavoriteOpen(false);
    }
  }, [shoe, isMobile, setIsCartOpen, setIsMobileNavOpen, setIsFavoriteOpen]);
  useEffect(()=>{
    if(!isSearchOpen){
      setTimeout(() => {
        setShoe("")
      }, 200);
    }
  },[isSearchOpen,setShoe])
  return isMobile ? (
    <>
      <button
        onClick={() => {
          if (!isSearchOpen) {
            setIsFavoriteOpen(false);
            setIsCartOpen(false);
            setIsMobileNavOpen(false);
          }
          setIsSearchOpen(!isSearchOpen);
        }}
      >
        <img
          src="/assets/icons/search.svg"
          alt="Search Icon"
          className="h-4 w-auto"
        />
      </button>
      {isSearchOpen && (
        <motion.div variants={popupVariants} initial='hidePopup' animate='showPopup' exit='hidePopup' className="absolute top-10 left-0 z-50 p-4 flex flex-col justify-center items-center gap-2 h-[calc(100vh-2rem)] w-screen bg-white">
          <input
            type="text"
            placeholder="Search for shoes..."
            className="w-3/4 active:border-none focus:outline-none border-2 border-black rounded-2xl px-2 py-1 text-sm font-inter bg-white max-sm:mb-auto"
            onChange={(e) => setShoe(e.target.value)}
            value={shoe}
          />
          <AnimatePresence>
          {shoe && (
              <div className="overflow-y-auto h-full w-full flex flex-col">
                {searchResult.length === 0 ? (
                  <p className="m-auto">No results found</p>
                ) : (
                  searchResult.map((item, index) => (
                    <Link
                    onClick={() => {
                        setIsSearchOpen(false);
                    }}
                      to={`/product/${item.id}`}
                      className="flex justify-start items-start gap-3 w-full border-b border-black p-2 hover:bg-black/10"
                      key={index}
                    >
                      <img className="w-16 h-16 object-cover object-center" src={item.src} alt="shoe" />
                      <div>
                        <h3 className="text-black">
                          {item.name.length > 15
                            ? item.name.slice(0, 15) + "..."
                            : item.name}
                        </h3>
                        <h4 className="text-black">{item.price}$</h4>
                      </div>
                    </Link>
                  ))
                )}
              </div>
)}
</AnimatePresence>
        </motion.div>
      )}
    </>
  ) : (
    <div className="bg-white flex justify-between items-center rounded-3xl h-full w-52 p-2 px-6">
      <img
        src="/assets/icons/search-black.svg"
        alt="Search Icon"
        className="h-full w-auto"
      />
      <input
        type="text"
        placeholder="Search for shoes..."
        className="w-5/6 active:border-none focus:outline-none text-sm font-inter"
        onChange={(e) => setShoe(e.target.value)}
        value={shoe}
        onBlur={() => {
          setTimeout(() => {
            setShoe("");
          }, 200);
        }}
      />
      {shoe && (
        <div className="absolute top-12 right-10 w-96 h-96 bg-white shadow-xl rounded-lg p-2">
          <div className="overflow-y-auto h-full w-full flex flex-col">
            {searchResult.length === 0 ? (
              <p className="m-auto">No results found</p>
            ) : (
              searchResult.map((item, index) => (
                <Link
                  to={`/product/${item.id}`}
                  className="flex justify-start items-start gap-3 w-full border-b border-black p-2 hover:bg-black/10"
                  key={index}
                >
                  <div className="w-20 h-20 overflow-hidden rounded">
                      <img 
                        src={item.src} 
                        alt={item.name} 
                        className="w-20 h-20 object-cover object-center"
                      />
                  </div>
                  <div>
                    <h3 className="text-black">
                      {item.name.length > 15
                        ? item.name.slice(0, 15) + "..."
                        : item.name}
                    </h3>
                    <h4 className="text-black">{item.price}$</h4>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
