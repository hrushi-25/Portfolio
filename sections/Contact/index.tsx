"use client";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";

const infoItems = [
  {
    icon: Mail,
    label: "Email",
    value: "hrishikeshrathod02@gmail.com",
    link: "mailto:hrishikeshrathod02@gmail.com",
    color: "text-blue-400",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9284069484",
    link: null,
    color: "text-purple-400",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Mumbai, India",
    link: null,
    color: "text-pink-400",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 px-8">
      <div className="max-w-6xl mx-auto">

        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-12">
          Get In{" "}
          <span className="bg-gradient-to-r from-[#3B82F6] to-[#A855F7] bg-clip-text text-transparent">
          Touch
          </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have a project idea or collaboration opportunity? Reach out.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* LEFT SIDE */}
          <div className="space-y-10">
            {infoItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="group flex items-start gap-4 hover:translate-x-2 transition duration-300"
                >
                  <Icon className={`${item.color} transition group-hover:scale-110`} />

                  <div>
                    <p className="font-semibold">{item.label}</p>
                    {item.link ? (
                      <a
                        href={item.link}
                        className="text-gray-400 hover:text-white transition"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-gray-400">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              );
            })}

            {/* Social */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              viewport={{ once: true }}
              className="pt-6 flex gap-6"
            >
              <a
                href="https://github.com/hrushi-25"
                target="_blank"
                className="p-3 rounded-xl border border-white/10 hover:border-blue-500 hover:bg-blue-500/10 transition duration-300 hover:scale-110"
              >
                <Github />
              </a>

              <a
                href="https://www.linkedin.com/in/hrishikesh-rathod-060328320?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                className="p-3 rounded-xl border border-white/10 hover:border-purple-500 hover:bg-purple-500/10 transition duration-300 hover:scale-110"
              >
                <Linkedin />
              </a>
            </motion.div>
          </div>

          {/* RIGHT SIDE FORM */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-xl"
          >
            <form className="space-y-6">

              {["Your Name", "Your Email"].map((placeholder, index) => (
                <motion.input
                  key={index}
                  type={placeholder.includes("Email") ? "email" : "text"}
                  placeholder={placeholder}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15 }}
                  viewport={{ once: true }}
                  className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 focus:shadow-[0_0_15px_rgba(59,130,246,0.4)] transition"
                />
              ))}

              <motion.textarea
                rows={5}
                placeholder="Your Message"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 focus:shadow-[0_0_15px_rgba(168,85,247,0.4)] transition"
              />

              <motion.button
                type="submit"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 transition font-medium"
              >
                Send Message
              </motion.button>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}