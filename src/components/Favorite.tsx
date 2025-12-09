import { Link } from "react-router-dom";
import { useCart } from "../context/UseCart";
export default function Favorite() {
    const { favoriteItems } = useCart();
    return (
        <div className="bg-white shadow-xl sm:rounded-lg h-full flex flex-col">
            <div className="p-4 border-b border-black/10">
                <h2 className="text-black font-bold text-lg">Favorite</h2>
            </div>
            {
                favoriteItems.length === 0 ? (
                    <div className="flex-1 flex items-center justify-center p-8">
                        <p className="text-black/60 text-center">Your favorite list is empty</p>
                    </div>
                ) : (
                    <>
                        <div className="flex-1 overflow-y-auto p-4 space-y-3">
                            {favoriteItems.map((item) => (
                                <Link
                                to={`/product/${item.id}`}
                                className="flex justify-start items-start gap-3 w-full border-b border-black p-2 hover:bg-black/10"
                                key={item.id}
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
                            ))}
                        </div>
                    </>
                )
            }
        </div>
    )
}