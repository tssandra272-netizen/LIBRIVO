import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full bg-[#241718] text-white pt-12">

      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10">

        {/* Brand */}
        <div>
          <h2 className="font-display text-3xl text-gold">
            LIBRIVO
          </h2>

          <p className="text-white/60 text-sm mt-4 leading-7 max-w-xs">
            An online book rental and membership management
            platform built for affordable reading.
          </p>
        </div>

        {/* Platform */}
        <div>
          <h3 className="text-gold mb-5 font-medium">
            Platform
          </h3>

          <div className="space-y-3 text-sm text-white/70">
            <Link to="/" className="block hover:text-gold">Home</Link>
            <Link to="/catalogue" className="block hover:text-gold">Catalogue</Link>
            <Link to="/memberships" className="block hover:text-gold">Memberships</Link>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-gold mb-5 font-medium">
            Quick Links
          </h3>

          <div className="space-y-3 text-sm text-white/70">
            <Link to="/about" className="block hover:text-gold">About Us</Link>
            <Link to="/contact" className="block hover:text-gold">Contact</Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-gold mb-5 font-medium">
            Contact
          </h3>

          <p className="text-sm text-white/70 leading-7">
            support@librivo.in<br />
            +91 80 4120 7788<br />
            Mon–Sat, 9 AM – 7 PM
          </p>
        </div>

      </div>

      <div className="border-t border-white/10 text-center px-6 py-5 text-xs text-white/50">
        © 2026 LIBRIVO. All Rights Reserved.
      </div>

    </footer>
  );
}