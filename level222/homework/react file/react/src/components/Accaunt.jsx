import React, { useEffect } from "react";
import { useState, useContext } from "react";
import { UserContext } from "../App";

function Accaunt() {
  const { users, setData } = useContext(UserContext);

  const [page, setpage] = useState("sing in");

  const [displey, setDispley] = useState("");

  const [info, setInfo] = useState();
  function submite(e) {
    e.preventDefault();
    setData((prev) => [
      ...prev,
      {
        name: e.target.name.value,
        number: e.target.number.value,
        password: e.target.password.value,
        money: Math.floor(Math.random() * 1000),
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

  function show() {
    if (page === "account" && info) {
      return (
        <>
          <div className="m-100">
            Welcome back, {info.name}{" "}
            <button
              onClick={() => {
                setInfo(null);
                setpage("sing in");
              }}
            >
              sing out
            </button>
          </div>
          <hr />
          <div>
            <div>
              <p>Premier Global Checking</p>
              <h3></h3>
            </div>
            <div>
              <p>Meridian High-Yield Vault (5.15%)</p>
              <h3></h3>
            </div>
            <div>
              <p>European Treasury Sub-Account</p>
              <h3></h3>
            </div>
          </div>
        </>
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
