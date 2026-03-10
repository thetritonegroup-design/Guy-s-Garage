import { Wrench, ShieldCheck, Clock, CheckSquare, Car, Users } from 'lucide-react';
import { motion } from 'motion/react';

const features = [
  {
    title: 'Expert Diagnostics',
    description: 'State-of-the-art diagnostic tools to find the root cause of complex engine and electrical issues quickly.',
    icon: Wrench,
  },
  {
    title: 'Honest Advice',
    description: 'Transparent pricing and clear communication. We never proceed with repairs without your explicit approval.',
    icon: ShieldCheck,
  },
  {
    title: 'Fast Turnaround',
    description: 'We know you need your vehicle back. Our efficient workshop processes ensure minimal downtime.',
    icon: Clock,
  },
  {
    title: 'Qualified Technicians',
    description: 'Our team consists of highly trained, experienced mechanics who take pride in their workmanship.',
    icon: Users,
  },
  {
    title: 'WOF & Inspections',
    description: 'Comprehensive Warrant of Fitness checks and pre-purchase inspections to keep you safe and compliant.',
    icon: CheckSquare,
  },
  {
    title: 'Free Loan Cars',
    description: 'Keep moving while we work on your vehicle. Courtesy cars available for our servicing customers.',
    icon: Car,
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-white relative overflow-hidden border-b border-slate-200">
      {/* Subtle grid background for that premium tech feel */}
      <div className="absolute inset-0 bg-grid-slate-200/[0.5] bg-[size:32px_32px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4 tracking-tight">
            Why choose Guy's Garage?
          </h2>
          <p className="text-lg text-slate-600">
            We combine old-fashioned honest service with modern diagnostic technology to provide the best care for your vehicle.
          </p>
        </div>

        {/* Baseten-inspired grid with dotted borders */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200 border-dashed">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-8 border-r border-b border-slate-200 border-dashed bg-white hover:bg-slate-50 transition-colors duration-300"
            >
              <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-slate-100 text-slate-900 group-hover:bg-red-50 group-hover:text-red-600 transition-colors duration-300">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3 font-display">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
              
              {/* Subtle hover interaction - small arrow appears */}
              <div className="absolute bottom-8 right-8 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                <div className="w-8 h-8 rounded-full bg-white shadow-sm border border-slate-200 flex items-center justify-center text-slate-400">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
