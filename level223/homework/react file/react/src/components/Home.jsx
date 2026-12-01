import React, { useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [card, setCard] = useState({
    name: "Sovereign Gold",
    material: "24K Brushed Brass-Core Metal",
    info: [
      "Unlimited private airport lounge access worldwide",
      "4.5% cashback on global travel & fine dining",
      "Dedicated 24/7 Meridian Private Concierge desk",
      "Complimentary multi-trip family travel insurance up to $2M",
    ],
    Annual: "$650 / yr",
    Credit: "Up to $250,000",
  });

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

      <div className="flex flex-col px-40 my-20 gap-5">
        <h2 className="text-white text-5xl font-medium max-w-175">
          Banking engineered for enduring ambition
        </h2>
        <div className="flex justify-between items-end">
          <p className="text-[#9fb0be] max-w-160">
            Every Meridian relationship combines dedicated human advisory with
            instant, borderless digital execution
          </p>
          <Link to="/service" className="text-[#c9ad6a] flex gap-5">
            View full service catalog <span>{`>`}</span>
          </Link>
        </div>

        <div className="flex justify-between gap-10">
          <div className="bg-[#11223a] border-[#c9ad6a]/25 border rounded-xl flex flex-col gap-5 justify-between p-5">
            <h4 className="text-white text-2xl">Private Wealth Management</h4>
            <p className="text-[#9fb0be] ">
              Tailored multi-asset portfolios, estate structuring, and direct
              access to institutional bond desks.
            </p>
            <div className="bg-[#c9ad6a] w-full h-[0.25px]"></div>
            <Link to="/service" className="text-[#c9ad6a] flex justify-between">
              Dedicated Senior Advisor <span className="text-white">{`>`}</span>
            </Link>
          </div>
          <div className="bg-[#11223a] border-[#c9ad6a]/25 border rounded-xl flex flex-col justify-between gap-5 p-5">
            <h4 className="text-white text-2xl">Corporate & Treasury</h4>
            <p className="text-[#9fb0be] ">
              Multi-currency liquidity management, automated FX hedging, and
              instant cross-border settlement.
            </p>
            <div className="bg-[#c9ad6a] w-full h-[0.25px]"></div>
            <Link to="/service" className="text-[#c9ad6a] flex justify-between">
              42 Settlement Currencies <span>{`>`}</span>
            </Link>
          </div>
          <div className="bg-[#11223a] border-[#c9ad6a]/25 border rounded-xl flex flex-col justify-between gap-5 p-5">
            <h4 className="text-white text-2xl">Bespoke Property Finance</h4>
            <p className="text-[#9fb0be] ">
              Flexible residential and commercial mortgages structured around
              complex international income profiles.
            </p>
            <div className="bg-[#c9ad6a] w-full h-[0.25px]"></div>
            <Link to="/service" className="text-[#c9ad6a] flex justify-between">
              From 5.10% Fixed APR <span>{`>`}</span>
            </Link>
          </div>
          <div className="bg-[#11223a] border-[#c9ad6a]/25 border rounded-xl flex flex-col justify-between gap-5 p-5">
            <h4 className="text-white text-2xl">Institutional Custody</h4>
            <p className="text-[#9fb0be] ">
              Segregated asset protection, biometric multi-signature approvals,
              and hardware-enforced vault security.
            </p>
            <div className="bg-[#c9ad6a] w-full h-[0.25px]"></div>
            <Link to="/service" className="text-[#c9ad6a] flex justify-between">
              ISO 27001 & Tier-1 Reserves <span>{`>`}</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-b border-[#c9ad6a]/25">
        <h2>The Meridian Metal Collection</h2>
        <p>
          Precision-milled payment instruments paired with zero foreign exchange
          markups and bespoke travel privileges.
        </p>

        <div>
          <div>
            <div></div>
            <div></div>
            <div></div>
          </div>

          <div>
            <h4></h4>
            <h3></h3>

            <p></p>
            <p></p>
            <p></p>
            <p></p>

            <div></div>

            <div>
              <p></p>
              <p></p>
              <p></p>
            </div>

            <div>
              <Link
                to="/service"
                className="text-[#c9ad6a] flex justify-between"
              >
                Request {card.name}
              </Link>
              <Link
                to="/service"
                className="text-[#c9ad6a] flex justify-between"
              >
                Compare All Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
