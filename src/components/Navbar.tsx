import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import Logo from "./Logo";

interface NavbarProps {
  onContactClick: () => void;
}

export default function Navbar({ onContactClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <Logo className="h-8 w-auto" />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Home</Link>
            <a href="#features" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Features</a>
            <a href="#about" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">About</a>
            <button 
              onClick={onContactClick}
              className="px-5 py-2 bg-primary text-white text-sm font-semibold rounded-full hover:opacity-90 transition-opacity cursor-pointer"
            >
              Contact Us
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-slate-100 px-4 py-6 flex flex-col gap-4"
        >
          <Link to="/" onClick={() => setIsOpen(false)} className="text-lg font-medium text-slate-600">Home</Link>
          <a href="#features" onClick={() => setIsOpen(false)} className="text-lg font-medium text-slate-600">Features</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="text-lg font-medium text-slate-600">About</a>
          <button 
            onClick={() => {
              setIsOpen(false);
              onContactClick();
            }}
            className="w-full py-3 bg-primary text-white font-semibold rounded-xl"
          >
            Contact Us
          </button>
        </motion.div>
      )}
    </nav>
  );
}
