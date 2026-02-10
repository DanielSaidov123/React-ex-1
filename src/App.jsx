import { useState } from "react";
import "./App.css";
import Header from "./components/Header.jsx";
import ProfileCard from "./components/ProfileCard.jsx";
import data from "../data.json";
import Footer from "./components/Footer.jsx";
function App() {
  return (
    <>
      <Header />
      <div className="cards-container">
      {data.map((e ,i) => <ProfileCard key={i}  name={e.name} description={e.description} person={e.person}/>)}
      </div>
      <Footer/>
    </>
    
  );
}

export default App;
