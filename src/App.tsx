import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import About from "./pages/About";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import {CartProvider} from "./context/CartContext";
function App() {
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home/>,
  },
  {
    path: "/shop",
    element: <Shop/>,
  },
  {
    path: "/product/:id",
    element: <Product />,
  },
  {
    path: "/about",
    element: <About />,
  }
])
  return (
    <CartProvider>
      <main className="w-full min-h-screen overflow-x-hidden">
          <RouterProvider router={router} />
      </main>
    </CartProvider>
  )
}

export default App
