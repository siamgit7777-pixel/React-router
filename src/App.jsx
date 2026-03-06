import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Nav from "./Component/Nav";
import Footer from "./Component/Footer";
import { Outlet } from "react-router-dom";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Nav />

      <div className="min-h-screen">
        <Outlet></Outlet>
      </div>
      <Footer />
    </>
  );
}

export default App;
