import React from "react";

function Home() {
  return (
    <>
      <div className="w-full flex pt-50 px-40 ">
        <div className="flex flex-col gap-8">
          <h1 className="text-[#c5a75f] text-6xl">
            Make your life better <br />
            <span className="text-5xl font-bold">with us</span>
          </h1>
          <p className="text-[#c7d2d7] text-xl font-sans">
            Private banking, global treasury, and generational <br /> wealth
            architecture crafted with Swiss-grade <br />
            precision and modern digital clarity.
          </p>
          <div className="flex gap-5">
            <button className="bg-[#c9ad6a] py-3 px-6 rounded">
              Open an Accaunt
            </button>
            <button className="py-3 px-8 rounded border-[#c9ad6a] border text-[#c9ad6a]">
              Explore Servise
            </button>
          </div>
        </div>
        <img
          src="../../public/imgs/hero.png"
          alt=""
          className="w-290 absolute top-0 right-0 z-0 "
        />
      </div>

      <div className="flex w-full py-10 px-40 bg-[#091526] z-3 mt-32 gap-40 text-[#c9ad6a] text-3xl border-t border-b border-[#c9ad6a]/25">
        <h3 className="flex flex-col">
          $48.2B
          <span className="text-[#c7d2d7] text-[16px] max-w-80">
            Assets Under Advisory
          </span>
        </h3>
        <h3 className="flex flex-col">
          140+
          <span className="text-[#c7d2d7] text-[16px] max-w-80">
            Global Corridors
          </span>
        </h3>
        <h3 className="flex flex-col">
          5.15%
          <span className="text-[#c7d2d7] text-[16px] max-w-80">
            Meridian Vault APY
          </span>
        </h3>
        <h3 className="flex flex-col">
          99.99%
          <span className="text-[#c7d2d7] text-[16px] max-w-80">
            Core Ledger Uptime
          </span>
        </h3>
      </div>
    </>
  );
}

export default Home;
