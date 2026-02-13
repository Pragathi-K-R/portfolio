import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "HOME", path: "/" },
    { name: "ABOUT", path: "/about" },
    { name: "PROJECTS", path: "/projects" },
    { name: "EXPERIENCE", path: "/experience" },
    { name: "EDUCATION", path: "/education" },
    { name: "CONTACT", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/">
          <a className="text-2xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary hover:text-shadow-glow transition-all">
            PRAGATHI RAM<span className="text-primary">.</span>
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <a
                className={cn(
                  "font-rajdhani font-semibold tracking-wider text-sm transition-all duration-300 hover:text-primary hover:text-glow",
                  location === item.path ? "text-primary text-glow border-b-2 border-primary" : "text-gray-400"
                )}
              >
                {item.name}
              </a>
            </Link>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white hover:text-primary transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-b border-primary/20 absolute w-full">
          <div className="flex flex-col p-6 space-y-4">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <a
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "font-orbitron text-xl hover:text-primary hover:translate-x-2 transition-all duration-300",
                    location === item.path ? "text-primary" : "text-gray-300"
                  )}
                >
                  {item.name}
                </a>
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
