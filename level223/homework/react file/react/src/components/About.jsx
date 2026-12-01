import React from "react";
import { Link } from "react-router-dom";

const principles = [
  {
    title: "Capital Preservation First",
    description:
      "We maintain a Tier-1 capital ratio well above regulatory minimums so client liquidity is never compromised.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.6}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
        />
      </svg>
    ),
  },
  {
    title: "Long-Horizon Alignment",
    description:
      "Every advisor is evaluated on multi-year client resilience rather than short-term product volume.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.6}
      >
        <circle cx="12" cy="12" r="9" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M14.828 9.172l-1.414 4.242-4.242 1.414 1.414-4.242 4.242-1.414z"
        />
      </svg>
    ),
  },
  {
    title: "Borderless Execution",
    description:
      "Seamless multi-currency accounts and direct clearing relationships across 140+ international markets.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.6}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21a9 9 0 100-18 9 9 0 000 18z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 000 18M12 3a14.5 14.5 0 010 18"
        />
      </svg>
    ),
  },
  {
    title: "Uncompromising Discretion",
    description:
      "Privacy-by-design architecture combining zero-trust infrastructure with dedicated human stewardship.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.6}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0"
        />
      </svg>
    ),
  },
];

const milestones = [
  {
    year: "1998",
    title: "Founded in Zurich",
    description:
      "Meridian Bank opens its doors as an independent private advisory house serving European family offices.",
  },
  {
    year: "2009",
    title: "London & New York Desks",
    description:
      "Expanded into cross-border corporate treasury and institutional fixed-income custody.",
  },
  {
    year: "2018",
    title: "Digital Core Transformation",
    description:
      "Launched our real-time multi-currency ledger, bringing private-bank precision to mobile and web.",
  },
  {
    year: "2026",
    title: "Global Presence & Tbilisi Hub",
    description:
      "Over $48B under advisory across five flagship hubs including our newest Eurasian regional center.",
  },
];

const hubs = [
  {
    city: "Zurich",
    role: "Global Headquarters",
    address: "Bahnhofstrasse 42",
  },
  {
    city: "London",
    role: "European Treasury",
    address: "22 Bishopsgate, EC2N",
  },
  {
    city: "New York",
    role: "Americas Advisory",
    address: "375 Park Avenue",
  },
  {
    city: "Singapore",
    role: "Asia-Pacific Custody",
    address: "10 Marina Boulevard",
  },
  {
    city: "Tbilisi",
    role: "Regional Digital Hub",
    address: "14 Rustaveli Avenue",
  },
];

function About() {
  return (
    <div className="min-h-screen bg-[#0b192c] text-[#e2e8f0]  py-16 mt-20">
      <div className="flex flex-col">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-16 px-40">
          <div className="lg:col-span-7">
            <h1 className="text-4xl sm:text-5xl font-serif text-[#c5a75f] leading-tight">
              Everything with us, built for generations
            </h1>
            <p className="text-[#c7d2d7] text-base sm:text-lg font-sans mt-6 leading-relaxed">
              Meridian Bank was founded on a straightforward conviction: modern
              banking should pair the enduring stability of a private
              institution with the effortless speed of contemporary engineering.
            </p>
            <p className="text-[#8693b4] text-sm sm:text-base font-sans mt-4 leading-relaxed">
              Today, we serve private clients, founders, and international
              enterprises with bespoke wealth strategies, resilient custody, and
              transparent digital tools.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#11223a] border border-[#1e3352] rounded-2xl p-8 text-center shadow-lg">
              <img
                src="../../public/imgs/logo.png"
                alt="Meridian Bank"
                className="w-16 mx-auto"
              />
              <h2 className="text-xl tracking-[0.25em] text-[#c5a75f] font-serif mt-4">
                MERIDIAN BANK
              </h2>
              <p className="text-sm italic text-[#8693b4] font-serif mt-2">
                “Make your life better with us.”
              </p>

              <div className="border-t border-[#1e3352] my-6" />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-2xl font-serif text-[#c5a75f]">21.4%</p>
                  <p className="text-xs text-[#8693b4] font-sans mt-1">
                    CET1 Capital Ratio
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-serif text-[#c5a75f]">AA-</p>
                  <p className="text-xs text-[#8693b4] font-sans mt-1">
                    Long-Term Credit Rating
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pt-8 pb-16 px-40">
          <h2 className="text-3xl font-serif text-white mb-8">
            Our Guiding Principles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((item) => (
              <div
                key={item.title}
                className="bg-[#11223a] border border-[#1e3352] rounded-xl p-6 flex flex-col gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-[#0b192c] border border-[#1e3352] flex items-center justify-center text-[#c5a75f]">
                  {item.icon}
                </div>
                <h3 className="text-lg font-serif text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#8693b4] font-sans leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className=" pt-16 pb-16 border-t border-b border-[#c9ad6a]/25 bg-[#091526] px-40">
          <h2 className="text-3xl font-serif text-white mb-10">
            Heritage & Milestones
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((item) => (
              <div key={item.year} className="border-t border-[#c9ad6a]/25 pt-5">
                <p className="text-2xl font-serif text-[#c5a75f]">
                  {item.year}
                </p>
                <h3 className="text-lg font-serif text-white mt-2">
                  {item.title}
                </h3>
                <p className="text-xs text-[#8693b4] font-sans mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-[#1e3352] pt-16 px-40">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-serif text-white">
                Global Flagship Hubs
              </h2>
              <p className="text-sm text-[#8693b4] font-sans mt-2">
                Private client suites available by appointment across five
                financial centers.
              </p>
            </div>
            <Link
              to="/about"
              type="button"
              className="self-start sm:self-auto border border-[#c9ad6a]  hover:bg-[#11223a] text-sm font-sans text-[#c9ad6a] px-5 py-2.5 rounded-lg transition cursor-pointer"
            >
              Book a Private Visit
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {hubs.map((hub) => (
              <div
                key={hub.city}
                className="bg-[#11223a] border border-[#1e3352] rounded-xl p-5 flex flex-col gap-1.5"
              >
                <h3 className="text-lg font-serif text-[#c5a75f]">
                  {hub.city}
                </h3>
                <p className="text-xs text-[#c5a75f]/80 font-sans">
                  {hub.role}
                </p>
                <p className="text-xs text-[#8693b4] font-sans mt-2">
                  {hub.address}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;
