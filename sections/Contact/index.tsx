"use client";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="relative min-h-screen py-32 px-8">
      <div className="max-w-4xl mx-auto text-center">
        
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          Let’s Build Something Together
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-gray-400 mb-10 text-lg"
        >
          Have a project idea, opportunity, or just want to connect?  
          Feel free to reach out.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <motion.a
            href="mailto:connect.neuraspark@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 transition font-medium"
          >
            Email Me
          </motion.a>

          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-xl border border-white/20 hover:border-white/40 transition font-medium"
          >
            View My Work
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
}
