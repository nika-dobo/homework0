import React from "react";
import { useState } from "react";

function Accaunt() {
  const [info, setInfo] = useState();
  function submite(e) {
    e.preventDefault();
    let name = e.target.name.value;
    let password = e.target.password.value;
    let user = { name: name, password: password };
    localStorage.setItem(name, JSON.stringify(user));
    setInfo(JSON.parse(localStorage.getItem(name)));
  }

  return (
    <div className="mx-auto my-30 bg-[#11223a] w-110 flex flex-col items-center px-10 py-8 rounded-2xl border-[#c5a75f]/25 border gap-3 shadow-lg shadow-black">
      <img src="../../public/imgs/logo.png" alt="" className="w-15" />
      <h3 className="text-3xl text-[#c5a75f]">Meridian Client Portal</h3>
      <p className="text-[#8693b4] text-sm font-sans text-center">
        Sign in to manage private vaults, metal cards, and global wires.
      </p>
      <form onSubmit={submite} action="" className="flex flex-col w-full gap-2">
        <label htmlFor="" className="text-[#c7d2d7]">
          Client ID or Email
        </label>
        <input
          name="name"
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
        <button className="bg-[#c9ad6a] rounded-md p-2">Enter Accaunt</button>
      </form>
      <p className="text-[#8693b4] text-sm font-sans text-center">
        Interactive demo environment — pre-filled credentials unlock sample
        balances and live transfers.
      </p>
    </div>
  );
}

export default Accaunt;
