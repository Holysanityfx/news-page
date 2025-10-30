import Retro from "../assets/images/image-retro-pcs.jpg"
import Top from "../assets/images/image-top-laptops.jpg"
import Game from "../assets/images/image-gaming-growth.jpg"
function Last() {
  return (
    <div className=" md:flex ">
      <div className="mt-10 flex">
        <img className="w-20 mr-9" src={Retro} alt="" />
        <div>
          <h1 className="text-pink-900 text-5xl font-extrabold">01</h1>
          <h2 className="font-bold text-2xl">Revivig Retro PCs</h2>
          <p>What happens when old PC's are given modern upgrades?</p>
        </div>
      </div>

      <div className="mt-10 flex">
        <img className="w-20 mr-9" src={Top} alt="" />
        <div>
          <h1 className="text-pink-900 text-5xl font-extrabold">02</h1>
          <h2 className="font-bold text-2xl">Top 10 Laptops of 2022</h2>
          <p>Our best oicks for various needs and budgets</p>
        </div>
      </div>

      <div className="mt-10 flex">
        <img className="w-20 mr-9" src={Game} alt="" />
        <div>
          <h1 className="text-pink-900 text-5xl font-extrabold">03</h1>
          <h2 className="font-bold text-2xl">The Growth of Gaming</h2>
          <p>How the pandemic has sparked fresh opportunities</p>
        </div>
      </div>
    </div>
  );
}

export default Last