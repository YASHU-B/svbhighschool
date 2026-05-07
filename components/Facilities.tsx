"use client";

import { motion } from "framer-motion";
import { Bus, Monitor, Presentation, Trophy } from "lucide-react";

export default function Facilities() {
  const facilities = [
    {
      name: "Bus Facilities Available",
      description: "Safe and reliable transportation services available across various routes for student convenience.",
      icon: <Bus className="w-8 h-8 text-white" />,
      color: "bg-blue-500",
    },
    {
      name: "Computer Lab",
      description: "State-of-the-art computer labs with high-speed internet to foster digital literacy.",
      icon: <Monitor className="w-8 h-8 text-white" />,
      color: "bg-indigo-500",
    },
    {
      name: "Smart Classrooms",
      description: "Interactive smart boards in classrooms to make learning engaging and visual.",
      icon: <Presentation className="w-8 h-8 text-white" />,
      color: "bg-emerald-500",
    },
    {
      name: "Playground & Sports",
      description: "Large playground with facilities for various sports to ensure physical fitness.",
      icon: <Trophy className="w-8 h-8 text-white" />,
      color: "bg-amber-500",
    }
  ];

  return (
    <section id="facilities" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary-blue/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-primary-green/20 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-wider text-primary-green-light uppercase mb-3"
          >
            Campus Life
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold"
          >
            World-Class Facilities
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {facilities.map((fac, idx) => (
            <motion.div
              key={fac.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors duration-300"
            >
              <div className={`w-14 h-14 ${fac.color} rounded-xl flex items-center justify-center mb-6 shadow-lg`}>
                {fac.icon}
              </div>
              <h4 className="text-xl font-bold mb-3">{fac.name}</h4>
              <p className="text-slate-300 leading-relaxed text-sm">
                {fac.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
