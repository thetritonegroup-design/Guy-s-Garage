import { Phone, Mail, MapPin, Menu, X, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col">
      {/* Top Bar - Preserving original brand blue */}
      <div className="hidden md:flex bg-blue-900 text-white/90 text-xs py-2 px-6 justify-between items-center border-b border-white/10">
        <div className="flex items-center gap-6 max-w-7xl mx-auto w-full px-4">
          <div className="flex items-center gap-2 hover:text-white transition-colors">
            <MapPin className="w-3.5 h-3.5" />
            <span>45c Parkhouse Road, Sockburn, Christchurch 8042</span>
          </div>
          <div className="flex items-center gap-6 ml-auto">
            <a href="tel:033417374" className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5" />
              <span>03 341 7374</span>
            </a>
            <a href="mailto:sales@guysgarage.co.nz" className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail className="w-3.5 h-3.5" />
              <span>sales@guysgarage.co.nz</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md border-slate-200 shadow-sm py-3'
            : 'bg-white border-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white font-display font-bold text-xl shadow-lg shadow-red-600/20">
              GG
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl leading-none tracking-tight text-slate-900">
                GUY'S GARAGE
              </span>
              <span className="text-[0.65rem] font-medium tracking-widest text-slate-500 uppercase mt-0.5">
                Automotive Experts
              </span>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-slate-900 hover:text-red-600 transition-colors">Home</a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Loan Cars</a>
            <div className="relative group flex items-center gap-1 cursor-pointer">
              <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">Mechanical Services</span>
              <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-900 transition-colors" />
            </div>
            <div className="relative group flex items-center gap-1 cursor-pointer">
              <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">Parts</span>
              <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-900 transition-colors" />
            </div>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Commercial & Fleet</a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Contact</a>
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="#book"
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-slate-900 rounded-full hover:bg-slate-800 transition-all hover:shadow-lg hover:shadow-slate-900/20 active:scale-95"
            >
              Book a Service
            </a>
            <button
              className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-xl"
          >
            <div className="flex flex-col p-4 gap-4">
              <a href="#" className="text-base font-medium text-slate-900 p-2 hover:bg-slate-50 rounded-md">Home</a>
              <a href="#" className="text-base font-medium text-slate-600 p-2 hover:bg-slate-50 rounded-md">Loan Cars</a>
              <a href="#" className="text-base font-medium text-slate-600 p-2 hover:bg-slate-50 rounded-md">Mechanical Services</a>
              <a href="#" className="text-base font-medium text-slate-600 p-2 hover:bg-slate-50 rounded-md">Parts</a>
              <a href="#" className="text-base font-medium text-slate-600 p-2 hover:bg-slate-50 rounded-md">Commercial & Fleet</a>
              <a href="#" className="text-base font-medium text-slate-600 p-2 hover:bg-slate-50 rounded-md">Contact</a>
              <div className="pt-4 border-t border-slate-100">
                <a
                  href="#book"
                  className="flex items-center justify-center w-full px-5 py-3 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors"
                >
                  Book a Service
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
