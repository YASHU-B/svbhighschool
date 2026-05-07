"use client";

import { motion } from "framer-motion";
import { BookOpen, GraduationCap } from "lucide-react";

export default function Classes() {
  const classes = [
    {
      id: "pre-primary",
      title: "Pre-Primary (LKG & UKG)",
      description: "Nurturing young minds in a safe, fun, and engaging environment with focus on social and cognitive development.",
      icon: <BookOpen className="w-10 h-10 text-orange-500" />,
      features: ["Activity based learning", "Safe & Caring environment", "Focus on social skills", "Early literacy & numeracy"],
    },
    {
      id: "primary",
      title: "Primary School (Classes 1 - 5)",
      description: "Laying a strong foundation through interactive learning, focus on basic literacy, numeracy, and character building.",
      icon: <BookOpen className="w-10 h-10 text-primary-blue" />,
      features: ["Interactive smart boards", "Play-way methodology", "Dedicated reading time", "Focus on creativity"],
    },
    {
      id: "high",
      title: "High School (Classes 6 - 10)",
      description: "Preparing students for board exams and beyond with specialized subjects, lab work, and competitive exam foundation.",
      icon: <GraduationCap className="w-10 h-10 text-primary-green" />,
      features: ["Well-equipped science labs", "Computer education", "Sports & extracurriculars", "Career counseling"],
    }
  ];

  return (
    <section id="classes" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-wider text-primary-green uppercase mb-3"
          >
            Curriculum
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-slate-900"
          >
            Classes Offered
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {classes.map((cls, idx) => (
            <motion.div
              key={cls.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform duration-300">
                {cls.icon}
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-4">{cls.title}</h4>
              <p className="text-slate-600 mb-8 leading-relaxed">
                {cls.description}
              </p>
              
              <ul className="space-y-3">
                {cls.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-slate-700 font-medium">
                    <svg className="w-5 h-5 text-primary-green mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
