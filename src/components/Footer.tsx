import { MapPin, Phone, Mail, Clock, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand & About */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white font-display font-bold text-lg shadow-lg shadow-red-600/20">
                GG
              </div>
              <span className="font-display font-bold text-xl leading-none tracking-tight text-white">
                GUY'S GARAGE
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Christchurch's trusted independent automotive workshop. Providing expert mechanical repairs, servicing, and honest advice to keep you safely on the road.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold font-display mb-6">Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-slate-400 hover:text-red-500 transition-colors">Vehicle Servicing</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-red-500 transition-colors">WOF Inspections</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-red-500 transition-colors">Brakes & Suspension</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-red-500 transition-colors">Engine Diagnostics</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-red-500 transition-colors">Commercial Fleet Care</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold font-display mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-400 leading-relaxed">
                  45c Parkhouse Road<br />
                  Sockburn<br />
                  Christchurch 8042
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-slate-500 shrink-0" />
                <a href="tel:033417374" className="text-sm text-slate-400 hover:text-white transition-colors">
                  03 341 7374
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-slate-500 shrink-0" />
                <a href="mailto:sales@guysgarage.co.nz" className="text-sm text-slate-400 hover:text-white transition-colors">
                  sales@guysgarage.co.nz
                </a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-white font-semibold font-display mb-6">Opening Hours</h4>
            <ul className="space-y-4">
              <li className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Monday - Friday</span>
                <span className="text-white font-medium">8:00 AM - 5:00 PM</span>
              </li>
              <li className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Saturday</span>
                <span className="text-white font-medium">Closed</span>
              </li>
              <li className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Sunday</span>
                <span className="text-white font-medium">Closed</span>
              </li>
              <li className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Public Holidays</span>
                <span className="text-white font-medium">Closed</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Guy's Garage. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-slate-500 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-slate-500 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
