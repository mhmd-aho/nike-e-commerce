import Card from "../components/Card";
import Navbar from "../components/Navbar";
import { bestShoes } from "../lib/constants";
import Button from "../components/Button";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="bg-black min-h-screenw-full flex flex-col gap-6 ">
      <Navbar />
      <div style={{ backgroundImage: 'url(/nike-e-commerce/assets/img/background.webp)' }} className="sm:h-[calc(100vh-3rem)] sm:mt-12 h-screen mt-10 flex flex-col justify-center items-center text-white sm:gap-6 gap-2 bg-fit bg-center">
        <h1 className="text-center">Experience Nike Like <br /> Never Before</h1>
        <div className="flex gap-2">
          <Link to="/product/air-jordan-1-mid"><Button type="primary">Buy Now</Button></Link>
          <Link to="/shop"><Button type="secondary">Explore</Button></Link>
        </div>
    </div>
    <div className="h-fit flex flex-col justify-center gap-3 sm:justify-around items-baseline pb-5 sm:px-3 ">
      <h2 className="text-white">Feauters</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:gap-8 gap-4 lg:w-3/4 w-full self-center" >
        <Card shoe={bestShoes[0]} />
        <Card shoe={bestShoes[1]} />
        <Card shoe={bestShoes[2]} />
        <Card shoe={bestShoes[3]} />
      </div>
    </div>
  </section>
)
}
