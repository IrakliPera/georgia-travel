import { MapPin, Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "მთავარი", href: "#home" },
    { name: "მიმართულებები", href: "#destinations" },
    { name: "ჩვენ შესახებ", href: "#about" },
    { name: "კონტაქტი", href: "#contact" },
  ];

  return (
    <header className="w-full bg-white border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2">
          <MapPin className="text-emerald-600" size={28} />
          <span className="text-xl font-bold tracking-tight">GeoTravel</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-gray-600 hover:text-emerald-600 transition"
            >
              {link.name}
            </a>
          ))}
        </div>

        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="მენიუს გახსნა"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden px-6 pb-5 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-gray-600 hover:text-emerald-600"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;
