import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Registration from "./pages/Registration";

import Catalogue from "./pages/Catalogue";
import Memberships from "./pages/Memberships";
import About from "./pages/About";
import Contact from "./pages/Contact";
import HowItWorks from "./pages/HowItWorks";
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetails";

function App() {
  return (
    <div className="min-h-screen bg-cream">

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/catalogue" element={<Catalogue />} />

        <Route path="/HowItWorks" element={<HowItWorks />} />

        <Route path="/memberships" element={<Memberships />} />
        
        <Route path="/blog" element={<Blog />} />

        <Route path="/blog/:id" element={<BlogDetails />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Registration />} />

      </Routes>

      <Footer />

    </div>
  );
}

export default App;