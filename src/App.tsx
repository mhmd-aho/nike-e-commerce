import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import About from "./pages/About";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import {CartProvider} from "./context/CartContext";
import Navbar from "./components/Navbar";
function Layout() {
  return (
    <CartProvider>
      <main className="w-full min-h-screen overflow-x-hidden">
        <Navbar />
        <Outlet/>
      </main>
    </CartProvider>
  )
}
function App() {
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children: [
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
    ]
  },
])
  return (
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  )
}
export default App
