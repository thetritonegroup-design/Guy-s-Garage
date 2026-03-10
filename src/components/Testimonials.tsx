import { Star } from 'lucide-react';
import { motion } from 'motion/react';

const testimonials = [
  {
    name: 'James Harrison',
    role: 'Local Resident',
    rating: 5.0,
    text: "Absolutely fantastic service. They diagnosed an engine issue that two other mechanics couldn't figure out. Honest pricing and they kept me informed the whole way. Highly recommend Guy's Garage.",
  },
  {
    name: 'Sarah Jenkins',
    role: 'Commuter',
    rating: 5.0,
    text: "I've been taking my car here for WOFs and servicing for three years. They are always professional, quick, and the free loan car makes it so easy to drop off before work.",
  },
  {
    name: 'Mark Davis',
    role: 'Fleet Manager',
    rating: 4.9,
    text: "We use Guy's Garage for our entire company fleet. Their turnaround times are exceptional and their preventative maintenance advice has saved us thousands. True professionals.",
  },
  {
    name: 'Emma Thompson',
    role: 'Family SUV Owner',
    rating: 5.0,
    text: "As someone who knows nothing about cars, I really appreciate how they explain what needs fixing without the confusing jargon. I never feel like I'm being upsold.",
  },
  {
    name: 'David Wilson',
    role: 'Tradesperson',
    rating: 4.8,
    text: "Got my brakes and suspension sorted here. The ute drives like new again. Solid workmanship, fair price, and they got it done exactly when they said they would.",
  },
  {
    name: 'Lisa Chen',
    role: 'Local Resident',
    rating: 5.0,
    text: "Trustworthy mechanics are hard to find, but these guys are the real deal. They even showed me the worn-out parts they replaced. Excellent communication and service.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white relative overflow-hidden border-t border-slate-200">
      {/* Subtle background gradient */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-50 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-sm font-medium mb-6"
          >
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span>Trusted by Christchurch Drivers</span>
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4 tracking-tight">
            Don't just take our word for it
          </h2>
          <p className="text-lg text-slate-600">
            Our reputation is built on honest work, clear communication, and getting the job done right the first time.
          </p>
        </div>

        {/* Unified UI inspired masonry/staggered grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(testimonial.rating)
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-slate-200 fill-slate-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-bold text-slate-900 font-display">
                  {testimonial.rating.toFixed(1)}
                </span>
              </div>
              
              <p className="text-slate-600 leading-relaxed mb-8 flex-grow">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-3 mt-auto pt-6 border-t border-slate-100">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold font-display">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900">{testimonial.name}</h4>
                  <p className="text-xs text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
