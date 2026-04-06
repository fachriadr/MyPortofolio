/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Code2, Palette, Rocket, Zap } from "lucide-react";

const SKILLS = [
  { name: "Frontend Development", icon: Code2, color: "text-blue-500", bg: "bg-blue-50" },
  { name: "UI/UX Design", icon: Palette, color: "text-purple-500", bg: "bg-purple-50" },
  { name: "Performance Optimization", icon: Zap, color: "text-yellow-500", bg: "bg-yellow-50" },
  { name: "Product Strategy", icon: Rocket, color: "text-green-500", bg: "bg-green-50" },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest">About Me</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Crafting digital experiences with precision and passion.
              </h3>
            </div>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              I'm a full-stack developer based in Jakarta, specializing in building 
              exceptional digital experiences. With over 5 years of experience, 
              I've worked with startups and established companies to bring their 
              ideas to life.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {SKILLS.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <div className={`p-3 rounded-xl ${skill.bg} ${skill.color}`}>
                    <skill.icon size={24} />
                  </div>
                  <span className="text-sm font-semibold text-gray-700">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://picsum.photos/seed/about/800/1000"
                alt="About Me"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-600 rounded-3xl -z-10 opacity-20 transform rotate-12" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-purple-600 rounded-3xl -z-10 opacity-20 transform -rotate-12" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
