import { motion } from 'motion/react';
import { Settings, Activity, Disc, Battery, ShieldCheck, Wrench } from 'lucide-react';

const services = [
  {
    title: 'Vehicle Servicing',
    description: 'Logbook servicing, oil changes, and comprehensive maintenance to keep your car running smoothly and efficiently.',
    icon: Settings,
    image: 'https://images.unsplash.com/photo-1632823471565-1ec2a748aa7e?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Advanced Diagnostics',
    description: 'We use the latest scanning tools to accurately diagnose engine check lights and complex electrical faults.',
    icon: Activity,
    image: 'https://images.unsplash.com/photo-1504222490345-c075b6008014?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Brakes & Suspension',
    description: 'Complete brake repairs, pad replacements, and suspension tuning for a safer, smoother ride.',
    icon: Disc,
    image: 'https://images.unsplash.com/photo-1599839619722-39751411ea63?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Tyres & Batteries',
    description: 'Premium tyre fitting, balancing, wheel alignments, and reliable battery replacements for all makes.',
    icon: Battery,
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'WOF Inspections',
    description: 'Thorough Warrant of Fitness checks to ensure your vehicle meets New Zealand safety standards.',
    icon: ShieldCheck,
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Engine Repairs',
    description: 'From minor fixes to major overhauls, our mechanics handle all mechanical repairs with precision.',
    icon: Wrench,
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800',
  },
];

export default function Services() {
  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4 tracking-tight">
              Comprehensive Auto Care
            </h2>
            <p className="text-lg text-slate-600">
              From routine maintenance to complex engine diagnostics, our fully equipped workshop handles it all with precision and care.
            </p>
          </div>
          <a
            href="#services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-red-600 transition-colors group"
          >
            View all services
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image Header */}
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 z-20 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center text-slate-900 shadow-sm">
                  <service.icon className="w-5 h-5" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-2 font-display group-hover:text-red-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
              
              {/* Subtle bottom border highlight on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
