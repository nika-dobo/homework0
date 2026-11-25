import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Futter from "./components/Futter";
import About from "./components/About";
import Contact from "./components/Contact";
import Home from "./components/Home";
import Resourses from "./components/Resourses";
import Service from "./components/Service";
import Accaunt from "./components/Accaunt";

function App() {
  return (
    <>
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
    </>
  );
}

export default App;
