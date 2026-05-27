import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#certifications", label: "Certifications" },
  { href: "#cloud-devops", label: "Cloud & DevOps" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen(!open);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/5 border-b border-white/10 transition-colors duration-300">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3 md:px-8">
        {/* LEFT: Logo */}
        <Link href="#home" className="text-2xl font-bold text-primary drop-shadow-md" aria-label="Bhargav C logo">
          BC
        </Link>
        {/* CENTER: Desktop Links */}
        <ul className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-slate-300 hover:text-white transition-colors duration-200"
                scroll={true}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        {/* RIGHT: Buttons */}
        <div className="flex items-center space-x-3">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener"
            className="px-4 py-1.5 bg-primary-500 text-white rounded-md hover:bg-primary-600 transition-colors duration-200"
          >
            Resume
          </a>
          <a
            href="https://github.com/BHARGAVC1"
            target="_blank"
            rel="noopener"
            className="text-slate-300 hover:text-white transition-colors duration-200"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/bhargav-c-a2a46535a"
            target="_blank"
            rel="noopener"
            className="text-slate-300 hover:text-white transition-colors duration-200"
          >
            LinkedIn
          </a>
          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden text-slate-300 hover:text-white focus:outline-none"
            onClick={toggle}
            aria-label="Toggle navigation menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </nav>
      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white/5 backdrop-blur-md border-t border-white/10"
          >
            <ul className="flex flex-col space-y-2 p-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block text-slate-300 hover:text-white"
                    onClick={() => setOpen(false)}
                    scroll={true}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
