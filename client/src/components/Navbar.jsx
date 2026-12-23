import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import {
  BookOpen,
  Menu,
  X,
  ArrowRight,
  UserRound,
  Truck,
  Headset,
  ShieldCheck,
} from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "/"],
    ["Catalogue", "/catalogue"],
    ["How It Works", "/HowItWorks"],
    ["Memberships", "/memberships"],
    ["Blog", "/blog"],
    ["About Us", "/about"],
    ["Contact", "/contact"],
  ];

  const linkStyle = ({ isActive }) =>
    `text-xs transition ${
      isActive
        ? "text-[#58151D] font-semibold"
        : "text-[#766B60] hover:text-[#58151D]"
    }`;

  return (
    <header className="w-full">

      {/* Announcement Bar */}
      <div className="bg-[#58151D] text-white px-6 py-2.5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 md:gap-4">

          <div className="flex items-center gap-2 text-[10px] md:text-xs">
            <Truck size={15} className="text-[#D8B66E] shrink-0" />
            <span>
              Doorstep delivery & scheduled pickup · Plans from ₹99/mo
            </span>
          </div>

          <div className="flex items-center gap-2 text-[10px] md:text-xs">
            <Headset size={15} className="text-[#D8B66E]" />
            <span>Support & Enquiries</span>
          </div>

          <div className="flex items-center gap-2 text-[10px] md:text-xs">
            <ShieldCheck size={15} className="text-[#D8B66E]" />
            <span>100% Inspected Copies</span>
          </div>

        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-[#F8F3E8] border-b border-[#E5DCCB]">

        <div className="max-w-7xl mx-auto px-6 lg:px-10 min-h-[76px] flex items-center justify-between">

          {/* LIBRIVO Logo */}
          <Link to="/" className="flex items-center gap-3">

            <div className="w-12 h-12 bg-[#58151D] rounded-xl flex items-center justify-center shadow-sm">
              <BookOpen
                size={27}
                strokeWidth={1.6}
                className="text-[#D8B66E]"
              />
            </div>

            <div className="flex flex-col">
              <h1
                className="text-2xl font-bold text-[#58151D] tracking-wide leading-tight"
                style={{
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                LIBRIVO
              </h1>

              <p className="font-sans text-[9px] uppercase tracking-[3px] font-semibold text-[#766B60] mt-1">
                Book Club
              </p>
            </div>

          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">

            {links.map(([name, path]) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                className={linkStyle}
              >
                {name}
              </NavLink>
            ))}

          </div>

          {/* Login and Register */}
          <div className="hidden lg:flex items-center gap-3">

            <Link
              to="/login"
              className="flex items-center gap-2 text-[#58151D] text-xs font-semibold px-4 py-3 hover:text-[#9B555B] transition"
            >
              <UserRound size={16} />
              Login
            </Link>

            <Link
              to="/register"
              className="flex items-center gap-2 bg-[#58151D] text-white px-5 py-3 rounded-full text-xs font-semibold hover:bg-[#70232C] transition"
            >
              Register
              <ArrowRight size={14} />
            </Link>

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-[#58151D]"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden bg-[#F8F3E8] border-t border-[#E5DCCB] px-6 py-6">

            <div className="flex flex-col gap-5">

              {links.map(([name, path]) => (
                <NavLink
                  key={path}
                  to={path}
                  end={path === "/"}
                  onClick={() => setMenuOpen(false)}
                  className={linkStyle}
                >
                  {name}
                </NavLink>
              ))}

              <hr className="border-[#DED5C7]" />

              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="text-[#58151D] text-sm font-semibold"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-[#58151D] text-white px-5 py-3 rounded-full text-sm font-semibold"
              >
                Register
                <ArrowRight size={16} />
              </Link>

            </div>

          </div>
        )}

      </nav>
    </header>
  );
}