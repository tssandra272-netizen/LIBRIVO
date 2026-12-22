import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  BookOpen,
  Menu,
  X,
  ArrowRight,
  UserRound,
} from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "/"],
    ["Catalogue", "/catalogue"],
    ["Memberships", "/memberships"],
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
      <div className="bg-[#58151D] text-white text-center py-2 px-4">
        <p className="font-sans text-[10px] md:text-xs tracking-wide">
          Discover your next favourite book with LIBRIVO.
          <Link
            to="/memberships"
            className="text-[#D8B66E] ml-2 underline"
          >
            Join Today →
          </Link>
        </p>
      </div>

      {/* Navigation */}
      <nav className="bg-[#F8F3E8] border-b border-[#E5DCCB]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 min-h-[76px] flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <BookOpen size={29} className="text-[#58151D]" />

            <div>
              <h1 className="font-display text-2xl font-bold text-[#58151D] tracking-wide">
                LIBRIVO
              </h1>

              <p className="font-sans text-[8px] uppercase tracking-[2px] text-[#766B60]">
                Read · Share · Repeat
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7">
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

          {/* Desktop Login and Register */}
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