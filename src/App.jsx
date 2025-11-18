import React from "react";
import Navbar from "./components/Navbar";
import GetStarted from "./components/GetStarted";
import OurService from "./components/OurService";
import Project from "./components/Project"; 
import Contact from "./components/Contact";
import Footer from "./components/Footer";
 
export default function App() {
  return (
    <div className=" sty">
      <Navbar />
      <GetStarted />
      <OurService />
      <Project/>
      <Contact/>
      <Footer/>
    </div>
  );
}
