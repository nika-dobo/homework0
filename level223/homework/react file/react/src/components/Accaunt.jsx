import React, { useEffect } from "react";
import { useState, useContext } from "react";
import { UserContext } from "../App";

function Accaunt() {
  const { users, setData } = useContext(UserContext);

  const [page, setpage] = useState("sing in");

  const [displey, setDispley] = useState("");

  const [info, setInfo] = useState();
  console.log(info);

  function submite(e) {
    e.preventDefault();
    setData((prev) => [
      ...prev,
      {
        name: e.target.name.value,
        number: e.target.number.value,
        password: e.target.password.value,
        money: Math.floor(Math.random() * 1000),
        vault: Math.floor(Math.random() * 200000),
        european: Math.floor(Math.random() * 5000),
        cardPice1: `${Math.floor(Math.random() * 10000) - 1} `,
        cardPice2: `${Math.floor(Math.random() * 10000) - 1} `,
        cardPice3: `${Math.floor(Math.random() * 10000) - 1} `,
        cardPice4: `${Math.floor(Math.random() * 10000) - 1} `,
        index: users.length,
      },
    ]);
  }

  function enter(e) {
    e.preventDefault();
    console.log(users);

    for (let i = 0; i < users.length; i++) {
      if (
        users[i].name === e.target.enterName.value &&
        users[i].password === e.target.enterPassword.value
      ) {
        setInfo(users[i]);
        setpage("account");
        return;
      }
    }
  }

  function transfer(e) {
    e.preventDefault();
    let name = e.target.transferName.value;
    let amout = Number(e.target.transferAmout.value);
    console.log(name, amout);

    for (let i in users) {
      if (name === users[i].name && info.money >= amout) {
        users[i].money = Number(users[i].money) + amout;
        console.log(users[info.index]);
        console.log(users[info.index]);

        users[info.index].money = users[info.index].money - amout;

        setInfo({ ...info, money: Number(info.money) });
        console.log(users);
        localStorage.setItem("users", JSON.stringify(users));
        break;
      }
    }
  }

  function show() {
    if (page === "account" && info) {
      return (
        <div className="min-h-screen bg-[#0b192c] text-[#e2e8f0] px-6 py-10 m-20">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1e3352]">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#c5a75f] font-sans">
                  PRIVATE CLIENT SUITE • ID MB-849201
                </p>
                <h1 className="text-3xl sm:text-4xl font-serif text-white mt-1">
                  Welcome back, {info.name}
                </h1>
              </div>
              <button
                onClick={() => {
                  setInfo(null);
                  setpage("sing in");
                }}
                className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#2a4060] bg-[#11223a]/70 hover:bg-[#11223a] text-sm font-sans text-[#c7d2d7] transition cursor-pointer"
              >
                Sign Out
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-[#11223a] border border-[#1e3352] rounded-xl p-6 flex flex-col justify-between gap-4 shadow-md">
                <p className="text-xs font-sans text-[#c5a75f]">
                  Premier Global Checking
                </p>
                <h3 className="text-3xl font-serif text-white">
                  $ {info.money}
                </h3>
                <p className="text-xs font-mono text-[#64748b] tracking-wider">
                  CH93 0076 2011 6238 5295 7
                </p>
              </div>

              <div className="bg-[#11223a] border border-[#1e3352] rounded-xl p-6 flex flex-col justify-between gap-4 shadow-md">
                <p className="text-xs font-sans text-[#c5a75f]">
                  Meridian High-Yield Vault (5.15%)
                </p>
                <h3 className="text-3xl font-serif text-white">
                  $ {info.vault}
                </h3>
                <p className="text-xs font-mono text-[#64748b] tracking-wider">
                  CH93 0076 2011 8840 1120 4
                </p>
              </div>

              <div className="bg-[#11223a] border border-[#1e3352] rounded-xl p-6 flex flex-col justify-between gap-4 shadow-md">
                <p className="text-xs font-sans text-[#c5a75f]">
                  European Treasury Sub-Account
                </p>
                <h3 className="text-3xl font-serif text-white">
                  € {info.european}
                </h3>
                <p className="text-xs font-mono text-[#64748b] tracking-wider">
                  DE89 3704 0044 0532 0130 00
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
              <div className="lg:col-span-7 bg-[#11223a] border border-[#1e3352] rounded-xl p-7 flex flex-col justify-between shadow-md">
                <div>
                  <h2 className="text-2xl font-serif text-white">
                    Instant Global Transfer
                  </h2>
                  <p className="text-sm font-sans text-[#8693b4] mt-1">
                    Dispatches from Premier Global Checking and updates your
                    ledger immediately.
                  </p>

                  <form
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6"
                    onSubmit={transfer}
                  >
                    <div>
                      <label className="block text-xs font-sans text-[#c7d2d7] mb-2">
                        Recipient Name or IBAN
                      </label>
                      <input
                        type="text"
                        name="transferName"
                        placeholder="e.g. Elena Kavtaradze"
                        className="w-full bg-[#0b192c] border border-[#243b5a] rounded-lg px-3.5 py-2.5 text-sm text-[#c7d2d7] placeholder-[#475569] outline-none focus:border-[#c5a75f]/60"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-sans text-[#c7d2d7] mb-2">
                        Amount (USD)
                      </label>
                      <input
                        type="text"
                        name="transferAmout"
                        placeholder="500.00"
                        className="w-full bg-[#0b192c] border border-[#243b5a] rounded-lg px-3.5 py-2.5 text-sm text-[#c7d2d7] placeholder-[#475569] outline-none focus:border-[#c5a75f]/60"
                      />
                    </div>

                    <input
                      className="bg-[#c9ad6a] hover:bg-[#d4ba7a] text-[#0b192c] font-sans font-medium text-sm px-5 py-2.5 rounded-lg inline-flex items-center gap-2 transition cursor-pointer"
                      type="submit"
                      value="Execute Transfer"
                    />
                  </form>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#11223a] border border-[#1e3352] rounded-xl p-7 flex flex-col justify-between gap-5 shadow-md">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-serif text-white">
                    Sovereign Card
                  </h2>
                  <span className="text-xs font-sans text-[#34d399] bg-[#064e3b]/50 border border-[#10b981]/30 px-3 py-0.5 rounded-full">
                    Active
                  </span>
                </div>

                <div className="rounded-xl p-6 bg-gradient-to-br from-[#4d3d1e] via-[#9e7e38] to-[#d9be72] shadow-lg border border-[#e5c97b]/30 flex flex-col justify-between min-h-[170px]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[0.2em] text-white/85 font-serif uppercase">
                      MERIDIAN BANK
                    </span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5 text-white/60"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
                      />
                    </svg>
                  </div>

                  <p className="text-lg sm:text-xl tracking-[0.18em] font-mono text-white font-medium my-4">
                    {info.cardPice1} **** **** {info.cardPice4}
                  </p>

                  <div className="flex items-center justify-between text-xs text-white/85">
                    <span className="tracking-wider uppercase font-sans">
                      {info.name}
                    </span>
                    <span className="font-mono">09/30</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    className="bg-[#0b192c]/60 hover:bg-[#0b192c] border border-[#243b5a] text-[#c7d2d7] text-xs font-sans py-2.5 px-3 rounded-lg flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    Reveal Number
                  </button>
                  <button
                    type="button"
                    className="bg-[#0b192c]/60 hover:bg-[#0b192c] border border-[#243b5a] text-[#c7d2d7] text-xs font-sans py-2.5 px-3 rounded-lg flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    Freeze Card
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    } else if (page === "sing in") {
      return (
        <div
          className={`mx-auto my-30 bg-[#11223a] w-110 flex ${displey} flex-col items-center px-10 py-8 rounded-2xl border-[#c5a75f]/25 border gap-3 shadow-lg shadow-black`}
        >
          <img src="../../public/imgs/logo.png" alt="" className="w-15" />
          <h3 className="text-3xl text-[#c5a75f]">Meridian Client Portal</h3>
          <p className="text-[#8693b4] text-sm font-sans text-center">
            Sign in to manage private vaults, metal cards, and global wires.
          </p>
          <form onSubmit={enter} className="flex flex-col w-full gap-2">
            <label htmlFor="" className="text-[#c7d2d7]">
              Client ID or Email
            </label>
            <input
              type="text"
              name="enterName"
              className="bg-[#0b192c] w-full py-1.5 px-3 rounded-md border-[#c5a75f]/50 border text-[#c7d2d7] mb-5"
            />
            <label htmlFor="" className="text-[#c7d2d7]">
              Passkey / Password
            </label>
            <input
              type="password"
              name="enterPassword"
              className="bg-[#0b192c] w-full py-1.5 px-3 rounded-md border-[#c5a75f]/50 border text-[#c7d2d7] mb-5"
            />
            <button className="bg-[#c9ad6a] rounded-md p-2">
              Enter Accaunt
            </button>
          </form>
          <p className="text-[#8693b4] text-sm font-sans text-center">
            Interactive demo environment — pre-filled credentials unlock sample
            balances and live transfers.
          </p>
          <p
            className="text-[#c5a75f] cursor-pointer"
            onClick={() => setpage("sing up")}
          >
            Create Accaunt
          </p>
        </div>
      );
    } else if (page === "sing up") {
      return (
        <div
          className={`mx-auto my-30 bg-[#11223a] w-110 flex ${displey} flex-col items-center px-10 py-8 rounded-2xl border-[#c5a75f]/25 border gap-3 shadow-lg shadow-black`}
        >
          <img src="../../public/imgs/logo.png" alt="" className="w-15" />
          <h3 className="text-3xl text-[#c5a75f]">Meridian Client Portal</h3>
          <p className="text-[#8693b4] text-sm font-sans text-center">
            Sign in to manage private vaults, metal cards, and global wires.
          </p>
          <form
            onSubmit={submite}
            action=""
            className="flex flex-col w-full gap-2"
          >
            <label htmlFor="" className="text-[#c7d2d7]">
              Client ID or Email
            </label>
            <input
              name="name"
              type="text"
              className="bg-[#0b192c] w-full py-1.5 px-3 rounded-md border-[#c5a75f]/50 border text-[#c7d2d7] mb-5"
            />
            <label htmlFor="" className="text-[#c7d2d7]">
              Phone Number
            </label>
            <input
              name="number"
              type="text"
              className="bg-[#0b192c] w-full py-1.5 px-3 rounded-md border-[#c5a75f]/50 border text-[#c7d2d7] mb-5"
            />
            <label htmlFor="" className="text-[#c7d2d7]">
              Passkey / Password
            </label>
            <input
              name="password"
              type="password"
              className="bg-[#0b192c] w-full py-1.5 px-3 rounded-md border-[#c5a75f]/50 border text-[#c7d2d7] mb-5"
            />
            <button className="bg-[#c9ad6a] rounded-md p-2">
              Create Accaunt
            </button>
          </form>
          <p className="text-[#8693b4] text-sm font-sans text-center">
            Interactive demo environment — pre-filled credentials unlock sample
            balances and live transfers.
          </p>
          <p
            className="text-[#c5a75f] cursor-pointer"
            onClick={() => setpage("sing in")}
          >
            Enter Accaunt
          </p>
        </div>
      );
    }
  }

  return <>{show()}</>;
}

export default Accaunt;
