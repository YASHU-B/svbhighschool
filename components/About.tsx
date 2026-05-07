"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold tracking-wider text-primary-green uppercase mb-3">About Our School</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
              Nurturing Minds, <br />
              <span className="text-primary-blue">Shaping The Future.</span>
            </h3>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Sri Viswa Bharathi Primary and High School has been a beacon of academic excellence in Nagari, Andhra Pradesh. We are dedicated to providing a holistic education that empowers students to reach their full potential.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Our mission is to foster a love for learning, instill strong moral values, and prepare our students to become responsible global citizens. We believe in creating a supportive and inspiring environment where every child can thrive.
            </p>

            <div className="flex gap-8">
              <div className="border-l-4 border-primary-green pl-4">
                <p className="text-3xl font-bold text-slate-900">34+</p>
                <p className="text-sm text-slate-500 font-medium">Years of Excellence</p>
              </div>
              <div className="border-l-4 border-primary-blue pl-4">
                <p className="text-3xl font-bold text-slate-900">10000+</p>
                <p className="text-sm text-slate-500 font-medium">Students Studied</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative">
              <img
                src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=1000"
                alt="Students studying"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary-green/20 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -top-6 -right-6 w-40 h-40 bg-primary-blue/20 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
