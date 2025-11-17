import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);
  const [activeSection, setActiveSection] = useState("projects");

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener("resize", handleResize);

    const handleScroll = () => {
      const sections = ["projects", "about", "contact"];
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 100 && top >= -el.offsetHeight + 100) {
            setActiveSection(id);
          }
        }
      });
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const links = [
    { name: "Projects", href: "#projects" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="sticky top-0 left-0 w-full z-50 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12 relative">
        {/* Logo */}
        <h1 className="text-2xl md:text-3xl font-extrabold neon-text neon-glow">
          Jackson Drake
        </h1>

        {/* Desktop Links */}
        {isDesktop && (
          <div className="flex gap-8 md:gap-12">
            {links.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                className={`nav-link neon-text neon-glow text-lg md:text-xl font-semibold ${
                  activeSection === link.href.substring(1) ? "underline" : ""
                }`}
                whileHover={{ scale: 1.05 }}
              >
                {link.name}
              </motion.a>
            ))}
          </div>
        )}

        {/* Mobile Hamburger */}
        {!isDesktop && (
          <button
            onClick={() => setOpen(!open)}
            className="absolute right-0 top-1/2 w-12 h-12 flex items-center justify-center rounded-full glass shadow-lg text-pink-400 transition-all duration-300 hover:scale-110 focus:outline-none"
            style={{
              transform: "translateY(-50%)",
              filter:
                "drop-shadow(0 0 8px #ff0088) drop-shadow(0 0 16px #ff0088)",
            }}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        )}
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {!isDesktop && open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="bg-black/90 backdrop-blur-md glass rounded-b-xl shadow-lg mt-2 mx-4 overflow-hidden"
          >
            <div className="flex flex-col px-6 py-6 gap-4">
              {links.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="nav-link text-center neon-text neon-glow"
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
