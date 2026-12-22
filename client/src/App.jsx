import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Registration from "./pages/Registration";


function App() {
  return (
    <div className="min-h-screen bg-cream">

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/Registration" element={<Registration />} />
        
      </Routes>

      <Footer />

    </div>
  );
}

export default App;