import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useContext, createContext, useEffect } from "react";
import Header from "./components/Header";
import Futter from "./components/Futter";
import About from "./components/About";
import Contact from "./components/Contact";
import Home from "./components/Home";
import Resourses from "./components/Resourses";
import Service from "./components/Service";
import Accaunt from "./components/Accaunt";

export const UserContext = createContext();

function App() {
  const [users, setData] = useState(() => {
    try {
      const savedUsers = localStorage.getItem("users");
      return savedUsers ? JSON.parse(savedUsers) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  return (
    <>
      <UserContext.Provider value={{ users, setData }}>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/service" element={<Service />} />
            <Route path="/about" element={<About />} />
            <Route path="/resourses" element={<Resourses />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/accaunt" element={<Accaunt />} />
          </Routes>
          <Futter />
        </BrowserRouter>
      </UserContext.Provider>
    </>
  );
}

export default App;
