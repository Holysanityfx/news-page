 import MobileI from "../assets/images/image-web-3-desktop.jpg"
 import Pc from "../assets/images/image-web-3-desktop.jpg"
function Hero() {
  return (
    <div className=" md:flex md:flex-wrap  ">
      <img className=" md:hidden h-60" src={MobileI} alt="" />
      <img className="hidden md:block w-200" src={Pc} alt="" />

      <div className="md:flex md:w-200 md: mt-5">
        <h1 className=" mt-5 mb-5 text-5xl font-extrabold">
          The Bright Future of Web 3.0?
        </h1>
        <div>
          <p>
            {" "}
            we dive into the next evolution of the web that claims to put the
            power of the platforms back into the hands of the people. But is it
            really fulfilling promise?
          </p>
          <button className="bg-amber-700 px-5 py-2 mt-5">Read More</button>
        </div>
      </div>

      <div className="p-4 bg-blue-950 mt-5 md:w-80 md:ml-auto md:-mt-83">
        <h1 className="text-3xl text-amber-500 mb-10 font-extrabold">New</h1>
        <div className="text-white">
          <h1 className="font-bold text-2xl mb-1">Hydrogen VS Electric Cars</h1>
          <p>Will Hydrogen-fueled cars ever catch up to Evs?</p>

          <hr className="mt-5" />
        </div>

        <div className="text-white mt-5">
          <h1 className="font-bold text-2xl mb-1">The Downsides of AI Artisty</h1>
          <p>What are the possible adverse effects of on-demands AI image generation?</p>

          <hr className="mt-5" />
        </div>

        <div className="text-white mt-5">
          <h1 className="font-bold text-2xl mb-1">Is VC funding Drying Up?</h1>
          <p>Orivate funding by VC firms is down 50% YOY. We take a look at what that means.</p>

        </div>
      </div>
    </div>
  );
}

export default Hero