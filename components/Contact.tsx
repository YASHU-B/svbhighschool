"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-wider text-primary-green uppercase mb-3"
          >
            Get in Touch
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-slate-900"
          >
            Contact Us
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100">
          <div className="p-10 md:p-14 bg-primary-blue text-white">
            <h4 className="text-2xl font-bold mb-8">Contact Information</h4>
            
            <div className="space-y-8">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-primary-green-light mt-1 flex-shrink-0" />
                <div className="ml-4">
                  <p className="font-semibold text-lg mb-1">Our Location</p>
                  <p className="text-blue-100 leading-relaxed">
                    Sri Viswa Bharathi High School,<br />
                    Prakasam Rd, Nagari,<br />
                    Andhra Pradesh – 517590
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="w-6 h-6 text-primary-green-light mt-1 flex-shrink-0" />
                <div className="ml-4">
                  <p className="font-semibold text-lg mb-1">Phone Number</p>
                  <p className="text-blue-100 leading-relaxed">09441135330</p>
                </div>
              </div>

              <div className="flex items-start">
                <Mail className="w-6 h-6 text-primary-green-light mt-1 flex-shrink-0" />
                <div className="ml-4">
                  <p className="font-semibold text-lg mb-1">Email Address</p>
                  <p className="text-blue-100 leading-relaxed">info@svbschoolnagari.com</p>
                </div>
              </div>

              <div className="flex items-start">
                <Clock className="w-6 h-6 text-primary-green-light mt-1 flex-shrink-0" />
                <div className="ml-4">
                  <p className="font-semibold text-lg mb-1">Working Hours</p>
                  <p className="text-blue-100 leading-relaxed">
                    Monday - Saturday<br />
                    9:00 AM - 5:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-96 lg:h-auto min-h-[400px] w-full">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3877.011666671077!2d79.5841743!3d13.3247325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52a78bba238b87%3A0x5210f8552cd8bafa!2sSri%20Viswa%20Bharathi%20primary%20and%20high%20school!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
