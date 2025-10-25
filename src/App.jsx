import React from "react";
// import { useLocation } from 'react-router-dom' // <-- REMOVE THIS LINE
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AnimatedRoutes from "./AnimatedRoutes";

function App() {
  // const location = useLocation(); // <-- AND REMOVE THIS LINE

  return (
    <div className='min-h-screen flex flex-col bg-brand-dark'>
      <Navbar />
      <main className='flex-grow'>
        <AnimatedRoutes />
      </main>
      <Footer />
    </div>
  );
}

export default App;
